import React, { useState, useEffect } from 'react'
import { Card } from 'antd'
import { ListDropdownRole } from '../config/constant/role/team_monitoring/index'

// for translate
import { useTranslation } from 'react-i18next';

const DropdownRole = ({ confirm, setValueDpdRole }) => {
    const { t, i18n } = useTranslation();
    const choiceClick = (value) => {
        confirm()
        setValueDpdRole(value)
    }
    
    return(
        <>
            <Card bodyStyle={{padding:"16px 24px 10px 24px",width:187}}>
                {
                    ListDropdownRole && ListDropdownRole.map((item, index) => (
                        <div
                            className='dpd-role-item'
                            id={item.id}
                            onClick={() => choiceClick(item.choiceClick)}
                        >
                            {
                                t(item.name)
                            }
                        </div>
                    ))
                }
                {/* <div className='dpd-role-item' id='dpd-unit' onClick={() => choiceClick("unit")}>Unit</div>
                <div className='dpd-role-item' id='dpd-sub_unit' onClick={() => choiceClick("sub_unit")}>Sub Unit</div>
                <div className='dpd-role-item' id='dpd-role' onClick={() => choiceClick("role")}>Role</div> */}
            </Card>
        </>
    )
}

export default DropdownRole