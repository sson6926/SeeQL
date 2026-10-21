import {lazy} from "react";

export const lazyNamed = (importFn, name) =>
    lazy(() => importFn().then((module) => ({default: module[name]})));
