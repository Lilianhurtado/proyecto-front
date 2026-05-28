$(function () {

  // inicia el slider de fotos con flechas
  $(".rslides").responsiveSlides({
    nav: true,
    namespace: "rslides"
  });

  // abre y cierra el menu hamburguesa
  $("#botonMenu").on("click", function () {
    $("#menu").toggleClass("activo"); // muestra u oculta el menu
    $(this).find("i").toggleClass("fa-bars fa-xmark"); // cambia el icono
  });

  // cierra el menu cuando se hace click en un enlace
  $("#menu a").on("click", function () {
    $("#menu").removeClass("activo");
    $("#botonMenu").find("i").addClass("fa-bars").removeClass("fa-xmark");
  });

});
