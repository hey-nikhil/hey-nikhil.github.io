import{r as v,a as h}from"./index.CzltbaZf.js";var f={exports:{}},t={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _;function j(){if(_)return t;_=1;var i=v(),o=Symbol.for("react.element"),c=Symbol.for("react.fragment"),a=Object.prototype.hasOwnProperty,p=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,y={key:!0,ref:!0,__self:!0,__source:!0};function m(s,e,d){var r,u={},x=null,l=null;d!==void 0&&(x=""+d),e.key!==void 0&&(x=""+e.key),e.ref!==void 0&&(l=e.ref);for(r in e)a.call(e,r)&&!y.hasOwnProperty(r)&&(u[r]=e[r]);if(s&&s.defaultProps)for(r in e=s.defaultProps,e)u[r]===void 0&&(u[r]=e[r]);return{$$typeof:o,type:s,key:x,ref:l,props:u,_owner:p.current}}return t.Fragment=c,t.jsx=m,t.jsxs=m,t}var R;function b(){return R||(R=1,f.exports=j()),f.exports}var n=b();function C(){const[i,o]=h.useState(0);function c(){o(0)}function a(){o(p=>p+1)}return n.jsxs("div",{children:[n.jsxs("div",{children:["Count: ",i]}),n.jsxs("div",{className:"flex gap-4 text-base mt-2",children:[n.jsx("button",{onClick:a,className:"bg-sky-500 text-white rounded-sm px-2 py-2",children:"Increment"}),n.jsx("button",{onClick:c,className:"bg-sky-500 text-white rounded-sm px-2 py-2",children:"Reset"})]})]})}export{C as default};
