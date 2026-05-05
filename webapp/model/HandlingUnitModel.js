sap.ui.define([
    "sap/ui/model/json/JSONModel"
], function (JSONModel) {
    "use strict";

    return {
        createHandlingUnitModel(){
            var oData = {
                "handlingUnits": [
                    {
                        "huNumber": "33213138",
                        "huType": "EPAL",
                        "contents": [
                            {
                                "contentType": "Carton",
                                "amount": 2,
                                "contentNumber": "00012",
                                "articles": [
                                    {
                                        "articleName": "Roulement à Billes",
                                        "quantity": "10",
                                        "batch": "",
                                        "articleNr": "010"
                                    },
                                    {
                                        "articleName": "Tuyau cuivre Φ10",
                                        "quantity": "15",
                                        "batch": "AS342",
                                        "articleNr": "020"
                                    },
                                    {
                                        "articleName": "Test",
                                        "quantity": "3500",
                                        "batch": "QS340",
                                        "articleNr": "030"
                                    },
                                    {
                                        "articleName": "TestA",
                                        "quantity": "2500",
                                        "batch": "ZAE40",
                                        "articleNr": "040"
                                    },
                                    {
                                        "articleName": "TestB",
                                        "quantity": "2500",
                                        "batch": "LO10",
                                        "articleNr": "050"
                                    }
                                ]
                            },
                            {
                                "contentType": "Boite Plastique",
                                "amount": 1,
                                "contentNumber": "00343",
                                "articles": [
                                    {
                                        "articleName": "Boulon M10x1,5",
                                        "quantity": "100",
                                        "batch": "",
                                        "articleNr": "010"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "huNumber": "30027408",
                        "huType": "Frigo",
                        "contents": [
                            {
                                "contentType": "Carton",
                                "amount": 3,
                                "contentNumber": "00687",
                                "articles": [
                                    {
                                        "articleName": "Ampoule Halogène 55W",
                                        "quantity": "40",
                                        "batch": "",
                                        "articleNr": "010"
                                    },
                                    {
                                        "articleName": "Câble électrique 5m",
                                        "quantity": "30",
                                        "batch": "2312391",
                                        "articleNr": "020"
                                    }
                                ]
                            }
                        ]
                    }
                ]
            };
            var oModel = new JSONModel(oData);
            return oModel;
        }
    };
});