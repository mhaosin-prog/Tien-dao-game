#!/usr/bin/env python3
# Tạo js/manifest.js: mã băm nội dung của từng file trong assets/.
# Đường dẫn ảnh mang mã băm này, nên khi cập nhật game trình duyệt chỉ tải lại ảnh nào thật sự đổi.
# Chạy lại mỗi khi thêm, sửa hoặc xoá file trong assets/:  python3 tools/manifest.py
import hashlib, json, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
base = os.path.join(root, 'assets')
av = {}
for d, _, fs in os.walk(base):
    for f in fs:
        p = os.path.join(d, f)
        with open(p, 'rb') as fh:
            av[os.path.relpath(p, base).replace(os.sep, '/')] = hashlib.sha1(fh.read()).hexdigest()[:8]
with open(os.path.join(root, 'js', 'manifest.js'), 'w', encoding='utf-8') as fh:
    fh.write('// Tự sinh bởi tools/manifest.py, đừng sửa tay\nconst AV=' + json.dumps(dict(sorted(av.items())), separators=(',', ':')) + ';\n')
# hình nền màn chờ nằm thẳng trong index.html nên phải đổi mã băm tại đó
import re
ih = os.path.join(root, 'index.html')
t = open(ih, encoding='utf-8').read()
open(ih, 'w', encoding='utf-8').write(re.sub(r'menu-nen\.webp\?h=\w+', 'menu-nen.webp?h=' + av['ui/menu-nen.webp'], t))
print(len(av), 'files')
