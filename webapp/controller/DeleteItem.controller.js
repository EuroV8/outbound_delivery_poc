sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "ui5/livraisons/model/HandlingUnitModel"
  ], function(Controller, History, HandlingUnitModel) {
    "use strict";
  
    return Controller.extend("ui5.livraisons.controller.DeleteItem", {
      onNavBack() {
          // Navigate back to the NEW_deliveryPreparation view if there's no history
          var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
          oRouter.navTo("NEW_deliveryPreparation");
      },
      onProceedToPacking() {
        // Navigate to the packingLaunchpad view
        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("packingLaunchpad");
      }
    });
  });