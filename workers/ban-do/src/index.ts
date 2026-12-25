// Máy chủ ô bản đồ (ADR-0005): chỉ phát bản đồ, không cơ sở dữ liệu, không bí mật, không nhật ký yêu cầu.
import { type EnvBanDo, phucVuBanDo } from './ban-do';

export default {
  fetch: (req: Request, env: EnvBanDo, ctx: ExecutionContext) => phucVuBanDo(req, env, ctx),
} satisfies ExportedHandler<EnvBanDo>;
