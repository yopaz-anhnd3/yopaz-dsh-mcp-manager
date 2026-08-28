# Yopaz DSH MCP Manager

Plugin quản lý máy chủ MCP cho DeepSeek Harness. Plugin bổ sung trang **Settings → MCP**, hỗ trợ máy chủ HTTP/Streamable HTTP và tiến trình stdio cục bộ.


## Tính năng

- Thêm, sửa, bật/tắt và xóa máy chủ MCP.
- HTTP với OAuth + PKCE hoặc Bearer token tĩnh.
- Nhập trực tiếp giá trị token hoặc tên biến môi trường.
- Header tĩnh và header lấy từ biến môi trường.
- stdio cho `npx`, `uvx`, `python` và các chương trình tương thích JSON-RPC.
- Hiển thị trạng thái kết nối, số lượng công cụ và danh sách công cụ có thể mở rộng.
- Cập nhật danh sách công cụ khi máy chủ gửi `notifications/tools/list_changed`.
- Cấu hình riêng theo workspace và khả năng ẩn máy chủ toàn cục trong workspace.
- Chế độ gọi công cụ theo nhu cầu, gồm tìm kiếm, xem schema và thực thi công cụ.

## Yêu cầu

- DeepSeek Harness với profile `web`.
- Node.js `>=22.19`.
- `pnpm` có trong `PATH`.

## Cài đặt phát triển

Clone repository:

```sh
git clone https://github.com/yopaz-anhnd3/yopaz-dsh-mcp-manager.git
cd yopaz-dsh-mcp-manager
```

Đặt thư mục plugin vào profile DSH dưới dạng dependency cục bộ. Ví dụ trong `package.json` của profile:

```json
{
  "dependencies": {
    "yopaz-dsh-mcp-manager": "file:../../../path/to/yopaz-dsh-mcp-manager"
  },
  "dsh": {
    "profile": {
      "bundles": [
        "@deepseek-ai/dsh-base",
        "@deepseek-ai/dsh-web-app",
        "yopaz-dsh-mcp-manager"
      ]
    }
  }
}
```

Sau đó cài dependency, khởi động lại profile web và tải lại giao diện. Khi cài bằng `dsh plugin add`, patch của plugin sẽ đăng ký host entry trong Loader tree.

Kiểm tra trước khi đóng gói:

```sh
npm run check
```

## Đóng góp và phát hành

1. Tạo branch riêng cho thay đổi.
2. Chạy `npm run check` và kiểm tra manifest plugin.
3. Không commit token, file state, `.env` hoặc thông tin xác thực.
4. Mở pull request tại repository chính thức.

Khi tạo bản phát hành package, tăng `version` trong cả `package.json` và `.codex-plugin/plugin.json`, sau đó kiểm tra package bằng:

```sh
npm pack --dry-run
```

## Cấu hình trong giao diện

Mở **Settings → MCP → +**.

### Máy chủ HTTP

- **Tên:** chỉ dùng chữ, số, `_` hoặc `-`; tên này tạo tiền tố công cụ `mcp__<tên>__...`.
- **URL:** địa chỉ MCP bắt đầu bằng `http://` hoặc `https://`.
- **Xác thực:** OAuth hoặc Bearer token tĩnh.
- **Token:** có thể nhập trực tiếp token hoặc nhập tên biến môi trường. Khi nhập trực tiếp, giá trị token không được ghi vào log.
- **Header:** dùng cho giá trị không nhạy cảm.
- **Header từ biến môi trường:** dùng cho khóa bí mật; chỉ lưu tên biến, không lưu giá trị.

Plugin tự thêm tiền tố `Bearer` khi gửi token. Có thể dán token có hoặc không có tiền tố này.

### Máy chủ stdio

Nhập lệnh, từng tham số trên một dòng, các biến môi trường và thư mục làm việc tùy chọn. Plugin giữ tiến trình chạy trong vòng đời của profile và tự dọn tiến trình khi dừng.

## Ví dụ cấu hình GitHub MCP

Trong giao diện, tạo máy chủ:

```text
Tên: github
Loại: HTTP
URL: https://api.githubcopilot.com/mcp/
Xác thực: Bearer Token tĩnh
Token: github_pat_...
```

Có thể thêm các header sau:

```text
X-MCP-Toolsets: repos,issues,pull_requests
X-MCP-Readonly: true
```

Dùng fine-grained token với quyền tối thiểu cần thiết. Giữ `X-MCP-Readonly: true` nếu chỉ cần đọc dữ liệu.

## Cấu hình theo workspace

Máy chủ riêng workspace được lưu tại:

```text
<workspace>/.dsh/dshmm/mcp.json
```

Ví dụ:

```json
{
  "mcpServers": {
    "filesystem": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "."]
    },
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/",
      "authMode": "static",
      "tokenEnv": "GITHUB_MCP_TOKEN"
    }
  },
  "exclude": []
}
```

`exclude` là danh sách tên máy chủ toàn cục cần ẩn trong workspace đó. File được theo dõi và tải lại khi thay đổi.

## Lưu trữ và bảo mật

- Cấu hình toàn cục và token OAuth nằm ở `~/.dsh/mcp-manager.json`.
- Token tĩnh có thể dùng biến môi trường để không ghi bí mật xuống đĩa.
- Không commit file state, token, cookie hoặc file `.env` vào Git.
- Nếu token từng bị lộ, hãy thu hồi và tạo token mới.

## Giới hạn

- Hiện chỉ cầu nối MCP tools; chưa cầu nối `resources` và `prompts`.
- OAuth yêu cầu máy chủ MCP hỗ trợ redirect loopback và dynamic client registration.
- stdio chạy dưới dạng tiến trình lâu dài của profile DSH.

## Giấy phép

MIT
