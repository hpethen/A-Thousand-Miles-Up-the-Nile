var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Amelia_Cairo_All_1 = new ol.format.GeoJSON();
var features_Amelia_Cairo_All_1 = format_Amelia_Cairo_All_1.readFeatures(json_Amelia_Cairo_All_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Amelia_Cairo_All_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Amelia_Cairo_All_1.addFeatures(features_Amelia_Cairo_All_1);
var lyr_Amelia_Cairo_All_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Amelia_Cairo_All_1, 
                style: style_Amelia_Cairo_All_1,
                popuplayertitle: 'Amelia_Cairo_All',
                interactive: true,
                title: '<img src="styles/legend/Amelia_Cairo_All_1.png" /> Amelia_Cairo_All'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Amelia_Cairo_All_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Amelia_Cairo_All_1];
lyr_Amelia_Cairo_All_1.set('fieldAliases', {'id': 'id', 'Location': 'Location', 'Date': 'Date', 'Notes': 'Notes', 'Reference': 'Reference', 'Image_Capt': 'Image_Capt', 'Image_Path': 'Image_Path', 'Details': 'Details', 'layer': 'layer', 'path': 'path', 'Image': 'Image', 'Image_pop': 'Image_pop', });
lyr_Amelia_Cairo_All_1.set('fieldImages', {'id': 'TextEdit', 'Location': 'TextEdit', 'Date': 'DateTime', 'Notes': 'TextEdit', 'Reference': 'TextEdit', 'Image_Capt': 'TextEdit', 'Image_Path': 'ExternalResource', 'Details': 'TextEdit', 'layer': 'TextEdit', 'path': 'ExternalResource', 'Image': 'ExternalResource', 'Image_pop': 'TextEdit', });
lyr_Amelia_Cairo_All_1.set('fieldLabels', {'id': 'inline label - always visible', 'Location': 'inline label - always visible', 'Date': 'inline label - always visible', 'Notes': 'inline label - always visible', 'Reference': 'inline label - always visible', 'Image_Capt': 'inline label - visible with data', 'Image_Path': 'no label', 'Details': 'inline label - visible with data', 'layer': 'hidden field', 'path': 'hidden field', 'Image': 'no label', 'Image_pop': 'no label', });
lyr_Amelia_Cairo_All_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});