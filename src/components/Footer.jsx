import React, { Fragment } from 'react'
import { Col, Row } from 'reactstrap'

const Footer = () => {
    return (
        <Fragment>
            <footer className="footer">
                <div className="container">
                    <Row className="align-items-center flex-row-reverse">
                        <Col md="12"sm="12" className=" mt-3 mt-lg-0 text-right">
                            {new Date().getFullYear()} © Digima ASIA
                        </Col>
                    </Row>
                </div>
            </footer>
        </Fragment>
    )
};

export default Footer;

