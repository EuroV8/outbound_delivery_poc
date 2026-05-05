<div align="center">

# Outbound Deliveries SAP PoC

*SAP Fiori app for warehouse outbound delivery preparation and packing*

[![OpenUI5](https://img.shields.io/badge/OpenUI5-1.126.1-1873B9?logo=sap&logoColor=white)](https://openui5.org)
[![SAP Fiori](https://img.shields.io/badge/SAP_Fiori-3-0FAAFF?logo=sap&logoColor=white)](https://experience.sap.com/fiori-design/)
[![OData v2](https://img.shields.io/badge/OData-v2-EE7913)](https://www.odata.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![SAP BAS](https://img.shields.io/badge/SAP-Business_Application_Studio-1B7AB8?logo=sap&logoColor=white)](https://www.sap.com/products/technology-platform/business-application-studio.html)
![Status](https://img.shields.io/badge/status-PoC-success)

</div>

## What it does

Replaces a paper-based _tedious_ warehouse picking process with a guided,
scan-driven interface that operators run on tablets and handheld
devices (Honeywell, Zebra, Motorola...). The flow covers:

1. **Picking** : operator scans the storage bin and enters the picked
   quantity; the UI validates against the transfer order in real time
   with color-coded feedback —
   $\textcolor{red}{\textsf{location wrong}}$ ·
   $\textcolor{orange}{\textsf{quantity short}}$ ·
   $\textcolor{green}{\textsf{both correct}}$.
   The confirm button stays disabled until both inputs match.
2. **Packing** : picked items are grouped into handling units
   (pallets, cartons, plastic boxes); items are added or removed via
   barcode scan.
3. **Confirmation** : the transfer order is closed back in SAP through
   a custom OData service, updating stock and triggering the
   downstream document flow.

## Tech stack

| Layer        | Stack |
|--------------|-------|
| **Frontend** | OpenUI5 1.126.1 (Fiori 3 theme) — XML views, MVC controllers, OData v2 + JSON models, custom CSS |
| **Data**     | OData v2 against a custom ABAP backend (`ZLIV_OT_SRV`); CSRF token handling for write ops on SAP WM transfer-order tables (`LTAP`) |
| **Scanning** | `sap.ndc` Barcode Scanner for bin, article, and handling-unit codes |
| **Tooling**  | SAP Business Application Studio, `fiori-tools-proxy`, `@sap/ux-ui5-tooling` |
| **UX**       | Responsive (desktop, tablet, phone); UI in French |

## Status

> **Tested end-to-end.** &nbsp; The implemented flows — picking validation, transfer-order confirmation, handling-unit management, barcode scan — were tested against a real SAP backend and work as expected.

## Running it

Backend connection details have been sanitized for obvious reasons. To run the app, edit `ui5.yaml` and `webapp/localService/metadata.xml` to point at your own SAP system, then:

```bash
npm install
npm start
```
