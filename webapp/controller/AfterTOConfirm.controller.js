sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History"
  ], function(Controller, History) {
    "use strict";
  
    return Controller.extend("ui5.livraisons.controller.AfterTOConfirm",{
      onInit(){
        const oRouter = this.getOwnerComponent().getRouter();
        oRouter.getRoute("end_otconfirm").attachPatternMatched(this._onObjectMatched, this);
      },
      _onObjectMatched(oEvent){
        this._onPopState = this.onGoBack.bind(this);
        window.addEventListener("popstate", this._onPopState);
      },
      onGoBack(){
        window.removeEventListener("popstate", this._onPopState);
        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("deliveries_n_tos");
      },
      onProceedToPacking(){
        window.removeEventListener("popstate", this._onPopState);
        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("packingLaunchpad");
      }
    });
  });