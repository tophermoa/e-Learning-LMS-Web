import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import NotFoundImage from "../../assets/images/png/general/img_404_error_not_found.png"
import { randBg } from '../../utils';
// color config
import { 
	colorTextNotFound
  } from '../../config/constant/color/index'

// for translate
import { useTranslation } from 'react-i18next';

const NotFound = () => { 
    const { t, i18n } = useTranslation();

	const setBackground = () => {
		document.body.style.background = "#24304A";
	}

	useEffect(() => {
		setBackground();
	}, [])

	return(
		<div className="page">
			<div className="container text-center ">
				<img src={NotFoundImage} alt="img" style={{width:'770px', height:'400px'}}/>
				<p className="font-weight-bold" style={{fontSize:'28px', color:colorTextNotFound, marginBottom:'11px'}}>
					{t('error_page.lost')}
				</p>
				<p style={{color:'#FFFFFF', fontSize:'16px', lineHeight:'normal', marginBottom:'0'}}>
					{t('error_page.it_looks')}
				</p>
				<p style={{color:'#FFFFFF', fontSize:'16px', lineHeight:'normal', marginBottom:'0'}}>
					{t('error_page.maybe')}
				</p>
			</div>
		</div>
	);
};

NotFound.propTypes = {};

NotFound.defaultProps = {};

export default NotFound;
