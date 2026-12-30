import os, shutil, re

root = os.path.abspath('.')
lib = os.path.join(root, 'projects', 'ng-neo-ui', 'src', 'lib')
pkg = os.path.join(root, 'projects', 'ng-neo-ui')

# 1. Build core entry from shared files.
core = os.path.join(pkg, 'core')
os.makedirs(os.path.join(core, 'directives'), exist_ok=True)
os.makedirs(os.path.join(core, 'config'), exist_ok=True)
os.makedirs(os.path.join(core, 'services'), exist_ok=True)

moves = [
    (os.path.join(lib, 'directives'), os.path.join(core, 'directives')),
    (os.path.join(lib, 'config', 'neo-components.config.ts'), os.path.join(core, 'config', 'neo-components.config.ts')),
    (os.path.join(lib, 'components', 'neo.types.ts'), os.path.join(core, 'neo.types.ts')),
    (os.path.join(lib, 'services', 'neo-loader.service.ts'), os.path.join(core, 'services', 'neo-loader.service.ts')),
    (os.path.join(lib, 'services', 'theme.service.ts'), os.path.join(core, 'services', 'theme.service.ts')),
    (os.path.join(lib, 'services', 'theme.service.spec.ts'), os.path.join(core, 'services', 'theme.service.spec.ts')),
]
for src, dst in moves:
    shutil.move(src, dst)

# 2. Move component folders to top-level entry folders.
components = ['accordion', 'button', 'card', 'carousel', 'input', 'link', 'loader', 'modal', 'scrolltop', 'search', 'slider', 'tabs', 'tooltip']
for name in components:
    src = os.path.join(lib, 'components', name)
    dst = os.path.join(pkg, 'neo-' + name)
    shutil.move(src, dst)

# 3. Rewrite imports in all library ts files.
entries_dir = pkg
new_dirs = [core] + [os.path.join(entries_dir, 'neo-' + n) for n in components]

def rewrite_imports(text):
    # Shared core imports.
    text = re.sub(r"from '(?:\.\./)+(?:directives/neo-component\.directive|directives/neo-input-component\.directive|neo\.types|components/neo\.types)'", "from 'ng-neo-ui/core'", text)
    text = re.sub(r"from '(?:\.\./)+services/neo-loader\.service'", "from 'ng-neo-ui/core'", text)
    text = re.sub(r"from '(?:\.\./)+services/theme\.service'", "from 'ng-neo-ui/core'", text)
    # Cross component imports.
    text = re.sub(r"from '(?:\.\./)+(?:components/)?button/neo-button\.component'", "from 'ng-neo-ui/neo-button'", text)
    text = re.sub(r"from '(?:\.\./)+(?:components/)?card/neo-card\.component'", "from 'ng-neo-ui/neo-card'", text)
    return text

for d in new_dirs:
    for dirpath, _, filenames in os.walk(d):
        for fn in filenames:
            if fn.endswith('.ts'):
                p = os.path.join(dirpath, fn)
                with open(p, encoding='utf-8') as f:
                    s = f.read()
                t = rewrite_imports(s)
                if t != s:
                    with open(p, 'w', encoding='utf-8', newline='') as f:
                        f.write(t)

# 4. Fix scss @use paths to styles/motion.
for d in new_dirs:
    for dirpath, _, filenames in os.walk(d):
        for fn in filenames:
            if fn.endswith('.scss'):
                p = os.path.join(dirpath, fn)
                with open(p, encoding='utf-8') as f:
                    s = f.read()
                if 'styles/motion' in s:
                    rel = os.path.relpath(os.path.join(pkg, 'styles', 'motion'), dirpath).replace('\\', '/')
                    s = re.sub(r'@use "[^"]*styles/motion"', '@use "' + rel + '"', s)
                    with open(p, 'w', encoding='utf-8', newline='') as f:
                        f.write(s)

# 5. core internal fixes.
for p in [os.path.join(core, 'directives', 'neo-input-component.directive.ts'), os.path.join(core, 'services', 'theme.service.ts')]:
    with open(p, encoding='utf-8') as f:
        s = f.read()
    s = s.replace("from '../components/neo.types'", "from '../neo.types'")
    with open(p, 'w', encoding='utf-8', newline='') as f:
        f.write(s)

with open(os.path.join(core, 'directives', 'neo-input-component.directive.ts'), encoding='utf-8') as f:
    s = f.read()

# spec fixes inside core services keep relative './theme.service', './neo-loader.service' when imported by specs
print('done')
