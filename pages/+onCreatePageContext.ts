import type { PageContextServer } from 'vike/types'

export async function onCreatePageContext(pageContext: PageContextServer) {
    const req = pageContext.runtime.req; // also tried `pageContext.runtime.express.req`

    console.log("My Custom Property:", req.myCustomProperty);
    console.log("Some Search Parameter:", req.query.foo);
}