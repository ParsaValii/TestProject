"use strict";

var gulp = require("gulp"),
    cleanCss = require("gulp-clean-css"),
    terser = require("gulp-terser"),
    sass = require('gulp-dart-sass'),
    watch = require('gulp-watch'),
    rename = require('gulp-rename'),
    changed = require('gulp-changed'),
    cached = require('gulp-cached'),
    touch = require('gulp-touch'),
    plumber = require('gulp-plumber'),
    autoprefixer = require('gulp-autoprefixer'),
    sequence = require('run-sequence'),
    ts = require('gulp-typescript'),
    sourcemaps = require('gulp-sourcemaps'),
    rimraf = require("rimraf");


var webrootFolder = "./wwwroot/";
var cssFolder = webrootFolder + "css/";
var jsFolder = webrootFolder + "js/";
var tsFolder = webrootFolder + "ts/";

var cssPath = cssFolder + "**/*.css";
var scssPath = cssFolder + "**/*.scss";
var minCssPath = cssFolder + "**/*.min.css";
var jsPath = jsFolder + "**/*.js";
var tsPath1 = tsFolder + "**/*.ts";
var minJsPath = jsFolder + "**/*.min.js";
var minTsPath = tsFolder + "**/*.js";

var adelStaticFolder = "./wwwroot/lib/adel-static/";
var cssFolder2 = adelStaticFolder + "css/";
var jsFolder2 = adelStaticFolder + "js/";
var tsFolder2 = adelStaticFolder + "ts/";

var scssPath2 = cssFolder2 + "**/*.scss";
var jsPath2 = jsFolder2 + "**/*.js";
var tsPath2 = tsFolder2 + "**/*.ts";
var minJsPath2 = jsFolder2 + "**/*.min.js";


gulp.task('sass1', function () {
    return gulp.src(scssPath)
        .pipe(plumber())
        .pipe(cached('sass'))
        .pipe(sourcemaps.init())
        .pipe(sass())
        .pipe(sourcemaps.write())
        .pipe(sourcemaps.init({ loadMaps: true }))
        .pipe(autoprefixer({
            cascade: false
        }))
        .pipe(sourcemaps.mapSources(function (sourcePath, file) {
            return sourcePath.replace('.css', '.scss');
        }))
        .pipe(sourcemaps.write(''))
        .pipe(gulp.dest(cssFolder));
});

gulp.task('sass2', function () {
    return gulp.src(scssPath2)
        .pipe(plumber())
        .pipe(cached('sass2'))
        .pipe(sourcemaps.init())
        .pipe(sass())
        .pipe(sourcemaps.write())
        .pipe(sourcemaps.init({ loadMaps: true }))
        .pipe(autoprefixer({
            cascade: false
        }))
        .pipe(sourcemaps.write(''))
        .pipe(gulp.dest(cssFolder));
});
gulp.task("sass", gulp.parallel("sass1", "sass2"));


gulp.task("clean:css", function (cb) {
    rimraf(cssPath, cb);
    rimraf(cssPath + ".map", cb);
});

gulp.task("clean:js1", function (cb) {
    rimraf(minJsPath, cb);
});

gulp.task("clean:js2", function (cb) {
    rimraf(minJsPath2, cb);
});

gulp.task("clean:ts", function (cb) {
    rimraf(minTsPath, cb);
    rimraf(minTsPath + ".map", cb);
});

gulp.task("clean:js", gulp.parallel("clean:js1", "clean:js2"));
gulp.task("clean", gulp.parallel("clean:js", "clean:css", "clean:ts"));



gulp.task("remove_sass1", function (cb) {
    rimraf(scssPath, cb);
});
gulp.task("remove_sass2", function (cb) {
    rimraf(scssPath2, cb);
});
gulp.task("remove_sass", gulp.parallel("remove_sass1", "remove_sass2"));


gulp.task('min:css', function () {
    return gulp.src([cssPath, '!' + minCssPath])
        .pipe(cached('mincss'))
        .pipe(cleanCss())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest(cssFolder));
});

gulp.task("min:js", function () {
    return gulp.src([jsPath, "!" + minJsPath])
        .pipe(cached('minjs'))
        .pipe(terser())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest(jsFolder));
});
gulp.task("min:js2", function () {
    return gulp.src([jsPath2, "!" + minJsPath2])
        .pipe(cached('minjs2'))
        .pipe(terser())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest(jsFolder2));
});

gulp.task("min", gulp.parallel("min:js", "min:js2", "min:css"));

var tsProject = ts.createProject('tsconfig.json');
gulp.task('ts1', function () {
    return gulp.src(tsPath1)
        .pipe(cached('ts'))
        .pipe(sourcemaps.init())
        .pipe(ts())
        .pipe(gulp.dest(tsFolder))
        .pipe(terser())
        .pipe(rename({ suffix: '.min' }))
        .pipe(sourcemaps.write(''))
        .pipe(gulp.dest(tsFolder));
});
gulp.task('ts2', function () {
    return gulp.src(tsPath2)
        .pipe(cached('ts'))
        .pipe(sourcemaps.init())
        .pipe(tsProject())
        .pipe(gulp.dest(tsFolder))
        .pipe(terser())
        .pipe(rename({ suffix: '.min' }))
        .pipe(sourcemaps.write(''))
        .pipe(gulp.dest(tsFolder));
});

gulp.task("ts", gulp.parallel("ts1", "ts2"));



gulp.task('watch', function () {
    watch(scssPath, gulp.series('sass1'));
    watch(scssPath2, gulp.series('sass2'));
    watch(tsPath1, gulp.series('ts1'));
    watch(tsPath2, gulp.series('ts2'));
});



gulp.task('clean_build', gulp.series('clean', 'sass', 'min', 'ts', 'remove_sass'));