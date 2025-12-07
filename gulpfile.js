import gulp from 'gulp';
import postcss from "gulp-postcss"
import autoprefixer from "autoprefixer"
import sourcemaps from "gulp-sourcemaps"
import cssbeautify from "gulp-cssbeautify"
import beautify from "gulp-beautify"
import dartSass from 'sass';
import gulpSass from 'gulp-sass';
const sass = gulpSass(dartSass);


//_______ task for scss folder to css main style 
gulp.task('watch', function () {
	return gulp.src('./src/assets/scss/**/*.scss')
		.pipe(sourcemaps.init())
		.pipe(sass())
		.pipe(beautify.css({ indent_size: 4 }))
		.pipe(sourcemaps.write(''))
		.pipe(gulp.dest('./src/assets/css'))
}
)

gulp.task("default", gulp.series("watch"));


