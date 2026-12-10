"""生成同文档 PC 原型及作用域样式，再同步本 FR mockups；只处理 FR-wen-007。"""
from pathlib import Path
import hashlib
import re
import shutil

ROOT = Path(__file__).resolve().parents[4]
DEMO = ROOT / 'demo/iteration'
FR = Path(__file__).resolve().parents[1]
SCOPE = '#fr007-product'


def scoped_selector(selector):
    selector = selector.strip()
    if selector in (':root', 'html', 'body', 'html,body'):
        return SCOPE
    return SCOPE + ' ' + selector


def scoped_css(css):
    """原产品CSS的规则仅含普通选择器、container和media，逐块加产品作用域。"""
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    output, pos = [], 0
    while pos < len(css):
        start = css.find('{', pos)
        if start < 0:
            break
        selector = css[pos:start].strip()
        depth, end = 1, start + 1
        while depth:
            if css[end] == '{':
                depth += 1
            elif css[end] == '}':
                depth -= 1
            end += 1
        body = css[start + 1:end - 1]
        if selector.startswith(('@media', '@container')):
            output.append(selector + '{' + scoped_css(body) + '}')
        else:
            # 仅在顶层逗号拆选择器；:is/:not等参数中的逗号必须原样保留。
            choices, current, level = [], '', 0
            for char in selector:
                if char in '([':
                    level += 1
                elif char in ')]':
                    level -= 1
                if char == ',' and not level:
                    choices.append(current)
                    current = ''
                else:
                    current += char
            choices.append(current)
            output.append(','.join(dict.fromkeys(scoped_selector(s) for s in choices)) + '{' + body + '}')
        pos = end
    return '\n'.join(output)


css = (DEMO / 'fr-wen-007-pc.css').read_text(encoding='utf-8-sig') + '\n' + (DEMO / 'fr-wen-007-navigation.css').read_text(encoding='utf-8-sig')
inline_css = scoped_css(css)
inline_css += '''
#fr007-product {position:relative;isolation:isolate;transform:translateZ(0);min-width:944px;min-height:600px;height:100%;overflow:hidden}
#fr007-product .modal {max-height:calc(100% - 32px)}
#fr007-product .drawer-header h2 {font-size:15px}
'''
(DEMO / 'fr-wen-007-pc-inline.css').write_text(
    '/* 自动生成；源：fr-wen-007-pc.css。仅本FR产品容器生效，保持与记录台样式隔离。 */\n' + inline_css,
    encoding='utf-8',
)
product = (DEMO / 'fr-wen-007-pc.html').read_text(encoding='utf-8-sig')
body = re.search(r'<body>(.*?)</body>', product, re.S).group(1).strip()
shell_path = DEMO / 'fr-wen-007-pc-daifa.html'
shell = shell_path.read_text(encoding='utf-8-sig')
if '<!-- FR007_PRODUCT_START -->' in shell:
    shell = re.sub(r'<!-- FR007_PRODUCT_START -->.*?<!-- FR007_PRODUCT_END -->',
                   lambda _: '<!-- FR007_PRODUCT_START --><div id="fr007-product">' + body + '</div><!-- FR007_PRODUCT_END -->', shell, flags=re.S)
else:
    shell, count = re.subn(r'<iframe id="product-frame".*?</iframe>',
                          lambda _: '<!-- FR007_PRODUCT_START --><div id="fr007-product">' + body + '</div><!-- FR007_PRODUCT_END -->', shell, flags=re.S)
    assert count == 1, '未找到唯一产品挂载位置'
version_content = inline_css + (DEMO / 'fr-wen-007-pc.js').read_text(encoding='utf-8-sig') + (DEMO / 'fr-wen-007-shell.js').read_text(encoding='utf-8-sig')
version = 'annotation-' + hashlib.sha256(version_content.encode('utf-8')).hexdigest()[:12]
shell = re.sub(r'<link rel="stylesheet" href="fr-wen-007-pc-inline.css(?:\?[^"]*)?">', '', shell)
shell = re.sub(r'<script defer src="fr-wen-007-pc.js(?:\?[^"]*)?"></script>', '', shell)
shell = re.sub(r'<script defer src="fr-wen-007-shell.js(?:\?[^"]*)?"></script>',
               f'<link rel="stylesheet" href="fr-wen-007-pc-inline.css?v={version}"><script defer src="fr-wen-007-shell.js?v={version}"></script><script defer src="fr-wen-007-pc.js?v={version}"></script>', shell)
shell_path.write_text(shell, encoding='utf-8')
destination = FR / 'mockups'
for name in ('fr-wen-007-pc-daifa.html', 'fr-wen-007-pc.html', 'fr-wen-007-pc.css',
             'fr-wen-007-pc-inline.css', 'fr-wen-007-navigation.css', 'fr-wen-007-pc.js', 'fr-wen-007-components.css', 'fr-wen-007-shell.js'):
    shutil.copyfile(DEMO / name, destination / name)
print('已生成同文档产品画面、隔离样式并同步 mockups。')
