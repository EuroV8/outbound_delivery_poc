sap.ui.define([
	"sap/ui/core/mvc/Controller"
], function(
	Controller
) {
	"use strict";

	return Controller.extend("ui5.livraisons.controller.AddItemLaunchpad",{
		_huNumber : null,
		onInit(){
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("addItemLaunchpad").attachPatternMatched(this.onObjectMatched, this);
        },
        onObjectMatched(oEvent){
			var oArgs = oEvent.getParameter("arguments");
            this._huNumber = oArgs.huNumber;
			
			this._onPopState = this.onGoBack.bind(this);
    		window.addEventListener("popstate", this._onPopState);
		},
        onGoBack(){
			window.removeEventListener("popstate", this._onPopState);
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("itemList", {huNumber : this._huNumber});
        },
		onAddItemScan(){
			window.removeEventListener("popstate", this._onPopState);
			
			const oRouter = this.getOwnerComponent().getRouter();
			oRouter.navTo("addItemScan", {huNumber: this._huNumber});
        },
	});
});