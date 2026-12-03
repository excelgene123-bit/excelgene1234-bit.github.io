var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_porto_buildings_1 = new ol.format.GeoJSON();
var features_porto_buildings_1 = format_porto_buildings_1.readFeatures(json_porto_buildings_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_porto_buildings_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_porto_buildings_1.addFeatures(features_porto_buildings_1);
var lyr_porto_buildings_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_porto_buildings_1, 
                style: style_porto_buildings_1,
                popuplayertitle: 'porto_buildings',
                interactive: true,
                title: '<img src="styles/legend/porto_buildings_1.png" /> porto_buildings'
            });
var format_porto_landuse_2 = new ol.format.GeoJSON();
var features_porto_landuse_2 = format_porto_landuse_2.readFeatures(json_porto_landuse_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_porto_landuse_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_porto_landuse_2.addFeatures(features_porto_landuse_2);
var lyr_porto_landuse_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_porto_landuse_2, 
                style: style_porto_landuse_2,
                popuplayertitle: 'porto_landuse',
                interactive: true,
                title: '<img src="styles/legend/porto_landuse_2.png" /> porto_landuse'
            });
var format_porto_roads_3 = new ol.format.GeoJSON();
var features_porto_roads_3 = format_porto_roads_3.readFeatures(json_porto_roads_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_porto_roads_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_porto_roads_3.addFeatures(features_porto_roads_3);
var lyr_porto_roads_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_porto_roads_3, 
                style: style_porto_roads_3,
                popuplayertitle: 'porto_roads',
                interactive: true,
                title: '<img src="styles/legend/porto_roads_3.png" /> porto_roads'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_porto_buildings_1.setVisible(true);lyr_porto_landuse_2.setVisible(true);lyr_porto_roads_3.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_porto_buildings_1,lyr_porto_landuse_2,lyr_porto_roads_3];
lyr_porto_buildings_1.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'type': 'type', 'area_m2': 'area_m2', 'admin_code': 'admin_code', });
lyr_porto_landuse_2.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'type': 'type', });
lyr_porto_roads_3.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'ref': 'ref', 'type': 'type', 'oneway': 'oneway', 'bridge': 'bridge', 'tunnel': 'tunnel', 'maxspeed': 'maxspeed', });
lyr_porto_buildings_1.set('fieldImages', {'osm_id': '', 'name': '', 'type': '', 'area_m2': '', 'admin_code': '', });
lyr_porto_landuse_2.set('fieldImages', {'osm_id': '', 'name': '', 'type': '', });
lyr_porto_roads_3.set('fieldImages', {'osm_id': '', 'name': '', 'ref': '', 'type': '', 'oneway': '', 'bridge': '', 'tunnel': '', 'maxspeed': '', });
lyr_porto_buildings_1.set('fieldLabels', {'osm_id': 'hidden field', 'name': 'inline label - visible with data', 'type': 'no label', 'area_m2': 'inline label - always visible', 'admin_code': 'hidden field', });
lyr_porto_landuse_2.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'type': 'no label', });
lyr_porto_roads_3.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'ref': 'no label', 'type': 'no label', 'oneway': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'maxspeed': 'no label', });
lyr_porto_roads_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});