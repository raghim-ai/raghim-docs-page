"""Find elements in a page with their source offsets (stdlib only), so edits leave the rest of the file untouched."""
import re
from html.parser import HTMLParser
VOID = {"area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"}
INLINE = {"a","strong","em","b","i","code","br","span","small","sup","sub","kbd","abbr"}

class Node:
    def __init__(self, tag, attrs, parent, start, inner):
        self.tag, self.attrs, self.parent, self.start, self.inner = tag, dict(attrs), parent, start, inner
        self.inner_end = self.end = inner
        self.children, self.text = [], ""
    def walk(self):
        yield self
        for c in self.children:
            yield from c.walk()

def parse(src):
    lines = [0]
    for line in src.splitlines(True):
        lines.append(lines[-1] + len(line))
    root = Node("#root", [], None, 0, 0)
    stack = [root]
    class P(HTMLParser):
        def where(self):
            line, col = self.getpos()
            return lines[line - 1] + col
        def handle_starttag(self, tag, attrs):
            at = self.where()
            node = Node(tag, attrs, stack[-1], at, at + len(self.get_starttag_text()))
            stack[-1].children.append(node)
            if tag not in VOID and not self.get_starttag_text().endswith("/>"):
                stack.append(node)
        def handle_startendtag(self, tag, attrs):
            at = self.where()
            node = Node(tag, attrs, stack[-1], at, at + len(self.get_starttag_text()))
            stack[-1].children.append(node)
        def handle_endtag(self, tag):
            at = self.where()
            for i in range(len(stack) - 1, 0, -1):
                if stack[i].tag == tag:
                    stack[i].inner_end, stack[i].end = at, src.index(">", at) + 1
                    del stack[i:]
                    return
        def handle_data(self, data):
            stack[-1].text += data
    P().feed(src)
    return root
