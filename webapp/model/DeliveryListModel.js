sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/odata/v2/ODataModel"
], function (JSONModel, ODataModel) {
    "use strict";

    return {
        createDeliveryListModel: function () {
            var oModel = new ODataModel("/sap/opu/odata/sap/ZLIV_OT_SRV/");
            var oJSONModel = new JSONModel();
    
            oModel.read("/DHeaderSet", {
                urlParameters: {
                    "$expand": "hdr2items"
                },
                success: function (oData) {
                    var aDeliveries = oData.results.map(function (delivery) {
                        var sortedTransportOrders = delivery.hdr2items.results.sort(function (a, b) { //sorting by increasing TO item numbers
                            return parseInt(a.toItemNr, 10) - parseInt(b.toItemNr, 10);
                        });
                        //TODO: add properties to view : storageType, storageBin
                        return {
                            deliveryNumber: delivery.deliveryNumber,
                            priority: delivery.priority,
                            provisionalDate: new Date(delivery.provisionalDate).toLocaleDateString('fr-FR'),
                            transportOrders: sortedTransportOrders.map(function (item) {
                                return {
                                    toNumber: item.toNumber,
                                    toNumberDisplay: parseInt(item.toNumber, 10).toString(),
                                    toItemNr: item.toItemNr,
                                    toItemNrDisplay: parseInt(item.toItemNr, 10).toString(),
                                    warehouseNr: item.warehouseNr,
                                    articleName: item.articleName,
                                    quantity: item.quantity,
                                    location: item.location,
                                    unit: item.unit,
                                    storageBin: item.storageBin,
                                    storageType: item.storageType
                                };
                            })
                        };
                    });
    
                    aDeliveries.sort(function (a, b) {
                        if (a.priority !== b.priority) {
                            return a.priority - b.priority; //Lower priority number means higher importance
                        }
                        return new Date(b.provisionalDate) - new Date(a.provisionalDate); //Nearest delivery date first
                    });
    
                    oJSONModel.setData({ deliveries: aDeliveries });
                },
                error: function (oError) {
                    console.error("Failed to fetch delivery data", oError);
                }
            });
    
            return oJSONModel;
        }
    };
});