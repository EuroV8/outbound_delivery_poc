sap.ui.define([
	"sap/ui/core/ComponentContainer"
], (ComponentContainer) => {
	"use strict";

	new ComponentContainer({
		name: "ui5.livraisons",
		settings : {
			id : "livraisons"
		},
		async: true
	}).placeAt("content");
});