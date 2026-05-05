sap.ui.define([
	"sap/ui/core/mvc/Controller",
], function(
	Controller
) {
	"use strict";

	return Controller.extend("ui5.livraisons.controller.StartPackingLaunchpad", {
        onInit(){
			const oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("startPackingLaunchpad").attachPatternMatched(this._onObjectMatched, this);
		},
		_onObjectMatched(oEvent) {
            this._onPopState = this.onGoBack.bind(this);
    		window.addEventListener("popstate", this._onPopState);
        },
        onGoBack(){
            window.removeEventListener("popstate", this._onPopState);
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("packingLaunchpad");
        },
        onScanCode(){
            window.removeEventListener("popstate", this._onPopState);
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("scanCode");
        },
        onLostCode(){
            window.removeEventListener("popstate", this._onPopState);
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("codeGen");
        }
	});
});