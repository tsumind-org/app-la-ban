// ignore: deprecated_member_use, chờ mọi gói chuyển sang material_ui
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

/// Header phẳng (Q75): nền đặc màu chủ đề, phân tách với nội dung cuộn bên
/// dưới bằng một đường kẻ mảnh. Dùng với `Scaffold(extendBodyBehindAppBar:
/// true)` và cộng `MediaQuery.paddingOf(context).top` vào phần đệm trên của
/// danh sách.
class LbHeader extends StatelessWidget implements PreferredSizeWidget {
  const new({required this.title, this.actions = const [], super.key});

  final Widget title;
  final List<Widget> actions;

  @override
  Size get preferredSize => const Size.fromHeight(kToolbarHeight);

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final toi = theme.brightness == Brightness.dark;
    return AppBar(
      title: title,
      actions: actions,
      backgroundColor: theme.colorScheme.surface,
      surfaceTintColor: Colors.transparent,
      scrolledUnderElevation: 0,
      elevation: 0,
      shape: Border(
        bottom: BorderSide(color: theme.colorScheme.outlineVariant),
      ),
      // Icon thanh trạng thái đặt theo chủ đề: để Android tự chọn thì mất trên
      // nền sáng (phát hiện trên M32).
      systemOverlayStyle:
          (toi ? SystemUiOverlayStyle.light : SystemUiOverlayStyle.dark)
              .copyWith(statusBarColor: Colors.transparent),
    );
  }
}
