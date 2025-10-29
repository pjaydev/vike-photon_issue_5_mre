This is a minimal reproduction example [Issue 5](https://github.com/vikejs/vike-photon/issues/5) reported in `vike-photon`.

The example is fully based on the [express-react example](https://github.com/vikejs/vike-photon/tree/main/examples/express-react) of the `vike-photon` repository, with minor type extensions and some added @type packages.

The type extensions for the Vike `Photon` interface as well as an extension of the Express `Request` object are defined in `server/types.d.ts` .

The `process.runtime.req` object used in `pages/+onCreatePageContext.ts` does not recognize the custom property `myCustomProperty` and also does not recognize standard properties like `query` that are definitely present on the Express `Request` object.

To show the type errors, execute the following commands in your terminal:

```bash
npm install
npm run test:types
```
---

To confirm, these are only type errors, start the server with

```bash
npm run dev
```

and open http://localhost:3000/?foo=bar in your browser.

The code runs fine and the properties are accessible at runtime as you can see in the server console output.
