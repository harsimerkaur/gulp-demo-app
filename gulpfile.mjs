// const gulp =  require('gulp');
// const imagemin = require('gulp-imagemin');




// // logs message
// gulp.task('message', function() {
//     return console.log('Gulp is running!');
// });

// gulp.task('copyHTML', function() {
//     return gulp.src('src/*.html')
//         .pipe(gulp.dest('dist'));
// }); 


// gulp.task('minifyImages', function() {
//     return gulp.src('src/images/*')
//         .pipe(imagemin())
//         .pipe(gulp.dest('dist/images'));
// }); 


/*
top level gulp functions
gulp.task - define tasks
gulp.src - point to files to use    
gulp.d
est - point to folder to output
gulp.watch - watch files and folders for changes    
gulp.series - run tasks in series
gulp.parallel - run tasks in parallel       
gulp-clean - clean folders
gulp-sass - compile sass to css

*/
import gulp from 'gulp';
import imagemin from 'gulp-imagemin';
import GulpUglify  from 'gulp-uglify';
import gulpSass from 'gulp-sass';
import  sassCompiler from 'sass';
import concat from 'gulp-concat';

const sass = gulpSass(sassCompiler);
// logs message
export const message = (done) => {
    console.log('Gulp is running!');
    done();
};

export const copyHTML = () => {
    return gulp.src('src/*.html')
        .pipe(gulp.dest('dist'));
};

export const minifyImages = () => {
    return gulp.src('src/images/*')
        .pipe(imagemin())
        .pipe(gulp.dest('dist/images'));
};


// export const minifyJS = () => {
//     return gulp.src('src/js/*.js')
//         .pipe(GulpUglify())
//         .pipe(gulp.dest('dist/js'));
// }   


export const compileSass = () => {
    return gulp.src('src/sass/*.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(gulp.dest('dist/css'));
}

// Define task to concatenate and minify JS files
// This task will take all JS files in src/js, concatenate them, and minify the result
export const minifyJS = () => {  
    return gulp.src('src/js/*.js')
    .pipe(concat("main.js"))
        .pipe(GulpUglify())
        .pipe(gulp.dest('dist/js'));
};


// define as task to watch for changes in files
gulp.task('watch', () => {
    gulp.watch('src/*.html', copyHTML);
    gulp.watch('src/images/*', minifyImages);
    gulp.watch('src/js/*.js', minifyJS);
    gulp.watch('src/sass/*.scss', compileSass);
}); 

// Define the default task
// This will run when you execute `gulp` in the terminal        

const main = gulp.series(
    message,
    copyHTML,
    minifyImages,
    minifyJS,
    compileSass
);

export { main as default };

