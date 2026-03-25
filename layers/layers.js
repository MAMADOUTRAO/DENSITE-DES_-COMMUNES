var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_COMM_NANDO_1 = new ol.format.GeoJSON();
var features_COMM_NANDO_1 = format_COMM_NANDO_1.readFeatures(json_COMM_NANDO_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_COMM_NANDO_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_COMM_NANDO_1.addFeatures(features_COMM_NANDO_1);
var lyr_COMM_NANDO_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_COMM_NANDO_1, 
                style: style_COMM_NANDO_1,
                popuplayertitle: 'COMM_NANDO',
                interactive: true,
    title: 'COMM_NANDO<br />\
    <img src="styles/legend/COMM_NANDO_1_0.png" /> 32 - 100<br />\
    <img src="styles/legend/COMM_NANDO_1_1.png" /> 100 - 168<br />\
    <img src="styles/legend/COMM_NANDO_1_2.png" /> 168 - 236<br />\
    <img src="styles/legend/COMM_NANDO_1_3.png" /> 236 - 304<br />\
    <img src="styles/legend/COMM_NANDO_1_4.png" /> 304 - 371<br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_COMM_NANDO_1.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_COMM_NANDO_1];
lyr_COMM_NANDO_1.set('fieldAliases', {'COUNTRY': 'COUNTRY', 'NAME_3': 'NAME_3', 'sup km²': 'sup km²', 'densite': 'densite', 'POPULATION DES COMMUNES DE NANDO_COUNTRY': 'POPULATION DES COMMUNES DE NANDO_COUNTRY', 'POPULATION DES COMMUNES DE NANDO_COMMUNE_1': 'POPULATION DES COMMUNES DE NANDO_COMMUNE_1', });
lyr_COMM_NANDO_1.set('fieldImages', {'COUNTRY': 'TextEdit', 'NAME_3': 'TextEdit', 'sup km²': 'TextEdit', 'densite': 'TextEdit', 'POPULATION DES COMMUNES DE NANDO_COUNTRY': 'TextEdit', 'POPULATION DES COMMUNES DE NANDO_COMMUNE_1': 'Range', });
lyr_COMM_NANDO_1.set('fieldLabels', {'COUNTRY': 'no label', 'NAME_3': 'no label', 'sup km²': 'no label', 'densite': 'inline label - always visible', 'POPULATION DES COMMUNES DE NANDO_COUNTRY': 'no label', 'POPULATION DES COMMUNES DE NANDO_COMMUNE_1': 'no label', });
lyr_COMM_NANDO_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});