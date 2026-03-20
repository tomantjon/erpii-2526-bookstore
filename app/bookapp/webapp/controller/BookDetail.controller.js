sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("my.bookshop.fe.bookapp.controller.BookDetail", {
    onInit() {
      this.oRouter = this.getOwnerComponent().getRouter();
      this.oRouter.getRoute("BookDetailRoute").attachPatternMatched(this._onRouteMatched, this);
    },

    _onRouteMatched: function (oEvent) {
      console.log("Route matched");
      let oArgs = oEvent.getParameter("arguments");
      let sBookId = oArgs.bookID;
      console.log(sBookId);

      let sBookPath = "/Books(" + sBookId + ")";
      this.getView().bindElement(sBookPath);
    },
  });
});
