import 'package:design_system/design_system.dart';
// ignore: deprecated_member_use, chờ mọi gói chuyển sang material_ui
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:i18n/i18n.dart';
import 'package:settings_feature/src/hanh_dong_rieng_tu.dart';
import 'package:settings_feature/src/thong_bao_du_lieu.dart';

/// Số điểm mốc đang lưu (null khi app không nối / đang đọc).
final FutureProvider<int?> _soDiemProvider = FutureProvider.autoDispose<int?>((
  ref,
) async {
  final dem = ref.watch(hanhDongRiengTuProvider).demDiem;
  return dem == null ? null : await dem();
});

/// Màn Quyền riêng tư: dữ liệu nằm ở đâu, xuất / xoá dữ liệu trên máy, xuất
/// báo lỗi ra tệp, lối tắt thu hồi quyền hệ thống.
class ManQuyenRiengTu extends ConsumerWidget {
  const new({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final l10n = context.l10n;
    final chu = Theme.of(context).textTheme;
    final hd = ref.watch(hanhDongRiengTuProvider);
    final soDiem = ref.watch(_soDiemProvider).value;
    return Scaffold(
      appBar: AppBar(title: Text(l10n.settingsPrivacy)),
      body: ListView(
        padding: const EdgeInsets.symmetric(vertical: LbSpacing.xs),
        children: [
          const Padding(
            padding: EdgeInsets.symmetric(horizontal: LbSpacing.md),
            child: ThongBaoDuLieu(),
          ),
          const Divider(),
          _TieuDe(l10n.privacyOnDevice),
          if (soDiem != null)
            ListTile(
              leading: const LbIcon(LbIcons.diemMoc),
              title: Text(l10n.privacyWaypoints(soDiem)),
            ),
          if (hd.xuatDuLieu case final xuat?)
            ListTile(
              key: const ValueKey('xuat'),
              title: Text(l10n.privacyExport),
              onTap: () => _xuat(context, xuat),
            ),
          if (hd.xuatBaoLoi case final xuat?)
            ListTile(
              key: const ValueKey('xuat-bao-loi'),
              title: Text(l10n.privacyCrashExport),
              subtitle: Text(l10n.privacyCrashExportHint),
              onTap: () => _xuat(context, xuat),
            ),
          if (hd.xoaToanBo case final xoa?)
            ListTile(
              key: const ValueKey('xoa-het'),
              title: Text(
                l10n.privacyDeleteAll,
                style: TextStyle(color: Theme.of(context).colorScheme.error),
              ),
              onTap: () async {
                if (await _xacNhanXoa(context)) await xoa();
              },
            ),
          if (hd.moCaiDatHeThong case final moCaiDat?) ...[
            const Divider(),
            _TieuDe(l10n.privacyPermissions),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: LbSpacing.md),
              child: Text(l10n.privacyPermissionsBody, style: chu.bodyMedium),
            ),
            ListTile(
              key: const ValueKey('cai-dat-he-thong'),
              leading: const LbIcon(LbIcons.caiDat),
              title: Text(l10n.privacyOpenSettings),
              onTap: moCaiDat,
            ),
          ],
        ],
      ),
    );
  }
}

Future<void> _xuat(BuildContext context, Future<bool> Function() xuat) async {
  final l10n = context.l10n;
  final ok = await xuat();
  if (context.mounted) {
    _bao(context, ok ? l10n.privacyExportDone : l10n.privacyExportFailed);
  }
}

void _bao(BuildContext context, String s) => ScaffoldMessenger.of(context)
  ..hideCurrentSnackBar()
  ..showSnackBar(SnackBar(content: Text(s)));

Future<bool> _xacNhanXoa(BuildContext context) async {
  final l10n = context.l10n;
  final kq = await showDialog<bool>(
    context: context,
    builder: (c) => AlertDialog(
      title: Text(l10n.privacyDeleteTitle),
      content: Text(l10n.privacyDeleteBody),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(c, false),
          child: Text(l10n.wpCancel),
        ),
        TextButton(
          key: const ValueKey('xac-nhan-xoa'),
          onPressed: () => Navigator.pop(c, true),
          style: TextButton.styleFrom(
            foregroundColor: Theme.of(c).colorScheme.error,
          ),
          child: Text(l10n.privacyDeleteConfirm),
        ),
      ],
    ),
  );
  return kq ?? false;
}

class _TieuDe extends StatelessWidget {
  const new(this.chu);

  final String chu;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.fromLTRB(
      LbSpacing.md,
      LbSpacing.md,
      LbSpacing.md,
      LbSpacing.xxs,
    ),
    child: Semantics(
      header: true,
      child: Text(
        chu,
        style: Theme.of(context).textTheme.titleSmall
            ?.copyWith(color: Theme.of(context).colorScheme.primary),
      ),
    ),
  );
}
