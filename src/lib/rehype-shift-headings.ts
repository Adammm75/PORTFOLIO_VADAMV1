/**
 * Demotes Markdown headings by one level (h1→h2 … h5→h6) **when the document
 * starts at h1**.
 *
 * Project pages already render the project name as the page's single <h1>, so
 * an article that opens on its own `#` heading would produce a second <h1> and
 * a broken outline. Articles written from `##` downwards are already nested
 * correctly and are left alone — shifting those would skip a level instead.
 */
type HastNode = {
  type?: string
  tagName?: string
  children?: HastNode[]
}

const HEADING = /^h([1-6])$/

export function rehypeShiftHeadings() {
  return (tree: HastNode) => {
    let shallowest = 7

    const measure = (node: HastNode) => {
      const match = node.type === 'element' && node.tagName?.match(HEADING)
      if (match) shallowest = Math.min(shallowest, Number(match[1]))
      node.children?.forEach(measure)
    }
    measure(tree)

    // Nothing to do for documents that already nest under the page title.
    if (shallowest !== 1) return

    const shift = (node: HastNode) => {
      const match = node.type === 'element' && node.tagName?.match(HEADING)
      if (match) {
        const level = Number(match[1])
        if (level < 6) node.tagName = `h${level + 1}`
      }
      node.children?.forEach(shift)
    }
    shift(tree)
  }
}
