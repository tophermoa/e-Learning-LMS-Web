import React, { useState, useEffect } from 'react'
import { useOutletContext, Link } from "react-router-dom";
import { Table, Card, Image, Row, Col, Select, Modal, Progress, Divider, Input, ConfigProvider } from 'antd';
import { CloseOutlined, SearchOutlined, DownOutlined, UpOutlined  } from '@ant-design/icons';
import ic_info_teamprofile from '../../../../../../../assets/images/svgs/ic_info_teamprofile.svg'
import useActions from './hooks/useActions'
import { Loader } from "../../../../../../../components/Loader";
import DropdownRole from "../../../../../../../components/DropdownRole";

// for translate
import { useTranslation } from 'react-i18next';

import { progressBarCircle } from '../../../../../../../config/constant/color/index'

import styles from './styles'




const TeamLearningStatusDetailDesktop = () => {
    const { t, i18n } = useTranslation();
    const [ TMOutlet ] = useOutletContext();
    const [ dataTableLearningStatusDetail, setDataTableLearningStatusDetail ] = useState([])
    const [ filter, setFilter ] = useState()
    const [ openModal, setOpenModal ] = useState(false)
    const [ dataModal, setDataModal ] = useState()
    const [valueSearch, setValueSearch] = useState("")
    const [ valueDpdRole, setValueDpdRole ] = useState("role")
    const [ filterOpen, setFilterOpen ] = useState(false)

    const dropdownItem = [
        {
            value: 'allprogress',
            label: <span data-index='0'>{t('feature.feature_tm.all_progress')}</span>,
        },
        {
            value: 'ongoing',
            label: <span data-index='1'>{t('feature.feature_tm.ongoing')}</span>,
        },
        {
            value: 'completed',
            label: <span data-index='2'>{t('feature.feature_tm.completed')}</span>,
        }
    ];

    const {
        setHomeTitle,
        location
    } = TMOutlet

    const titleRoleCondition = (valueRole) => {
        switch (valueRole) {
            case 'directorate': return t('feature.feature_tm.directorate'); 
            case 'division': return t('feature.feature_tm.division'); 
            case 'department': return t('feature.feature_tm.department');
            case 'group': return t('feature.feature_tm.group');
            case 'role': return t('feature.feature_tm.role');
            default: return t('feature.feature_tm.role');

            // case 'unit': return 'Unit'; 
            // case 'sub_unit': return 'Sub Unit'; 
            // case 'role': return 'Role';
            // default: return 'Role';
        }
     }

    const columns = [
        {
          title: 'No.',
          dataIndex: 'nomor',
          width:65
        },
        {
          title: t('feature.feature_tm.name'),
          dataIndex: 'teammember',
          width:555
        },
        {
            title: titleRoleCondition(valueDpdRole),
            dataIndex: 'role',
            filterDropdown:({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (<>
                    <DropdownRole confirm={confirm} setValueDpdRole={setValueDpdRole} />
                </>
            )
        }
    ];

    const { 
        loadingLearningStatusDetail,
        dataLearningStatusDetail
     } = useActions(location, filter, valueSearch);

     

     const onSearch = (searchValue) => {
        setValueSearch(searchValue)
    }

     const manipulateDataTable = () => {
        const result = []
        for (let i = 0; i < dataLearningStatusDetail.length; i++) {
            result.push({
              key: i,
              nomor: i+1,
              teammember: 
                <>
                    <Link to={`/team-monitoring/member/profile/${dataLearningStatusDetail[i].user_id}`} name="btn-detailprofile-team-monitoring" className='btn-link-detailprofile-team-monitoring' style={styles.marginleft5}>
                        {dataLearningStatusDetail[i].fullname}
                    </Link>
                </>
              ,
              role:`
                    ${dataLearningStatusDetail[i][valueDpdRole] !== "" ? dataLearningStatusDetail[i][valueDpdRole] : "-"}
                `
            });
        }
        
        setDataTableLearningStatusDetail(result)
    }

    const sortDataModal = (data) => {
        const dataSort = data.journeys.sort((first, sec) => first.progress - sec.progress)
        
        data.journeys = dataSort
        setDataModal(data)
    }

    const handleChange = (value) => {
        setFilter(value)
    };

    useEffect(() => {
        setHomeTitle(t('feature.feature_tm.team_profile'))
    },[])

    useEffect(() => {
        if(valueDpdRole !== "") manipulateDataTable()
    },[valueDpdRole])

    useEffect(() => {
        if(loadingLearningStatusDetail === false) manipulateDataTable()
    },[loadingLearningStatusDetail])
    
    return(
        <ConfigProvider 
            theme={{
                token:{
                    fontFamily: 'Roboto',
                    borderRadiusLG: '24px'
                }
            }}
        >
            <Card className='card-teamlearningstatusdetail-table-teammonitoring' style={styles.cardStyle} bordered={true} bodyStyle={styles.bodyStyle}>
                <Row style={styles.rowStyle}>
                    <Col span={12} style={styles.flexStart}>
                        <Input 
                            className='search-table'
                            name='search-name-team-monitoring'
                            style={styles.inputStyle}
                            size="large"
                            onPressEnter={(e) => onSearch(e.target.value)}
                            onChange={(e) => setValueSearch(e.target.value)}
                            placeholder={t('feature.feature_tm.search_name')}
                            prefix={<SearchOutlined  />} 
                        />
                    </Col>
                </Row>
                <Row>
                    <Col span={24}>
                        <Table 
                            className={`table-teamprofile-teammonitoring ${loadingLearningStatusDetail ? "table-loading" : ""}`}
                            loading={{
                                indicator: <Loader />,
                                spinning: loadingLearningStatusDetail
                            }}
                            columns={columns} 
                            dataSource={dataTableLearningStatusDetail} 
                            pagination={false}
                        />
                    </Col>
                </Row>
            </Card>

            <Modal 
                className='modal-detail-all-program'
                open={openModal}
                closeIcon={
                    <div style={styles.closeWrapper}
                        id="btn-modal-close-info-list-program-team-profile"
                    >
                        <CloseOutlined style={styles.icClose}/>
                    </div>
                }
                width={462}
                onCancel={() => {
                    setOpenModal(!openModal)
                }}
                transitionName="ant-fade"
                keyboard
                centered
                footer={false}
                style={styles.borderRadius24}
                title={dataModal !== undefined && dataModal !== null ? dataModal.fullname : ""}
            >
                {
                    dataModal !== undefined && dataModal !== null ?
                    <>
                        <div style={styles.titleOngoingWrap}>
                            <span style={styles.onGoingCount}>{t('feature.feature_tm.ongoing_program')} ({dataModal.total_ongoing})</span>
                        </div>
                        <Divider style={styles.dividerStyle} />
                        <div style={styles.dataModalWrap}>
                            {
                                dataModal.journeys.length > 0 ? 
                                    dataModal.journeys.map((item, index) => 
                                    (
                                        item.is_completed < 1 ? 
                                            <div className='list-program-ongoing-team-profile' key={index} style={{
                                                marginBottom:index < (dataModal.journeys.length - 1) ? "10px" : 0,
                                                display:"flex",
                                                alignItems:"center",
                                                paddingRight:"26px"
                                            }}>
                                                {/* program progress circle */}
                                                <Progress 
                                                    type="circle" 
                                                    strokeColor={progressBarCircle}
                                                    percent={item.progress} 
                                                    size={40} 
                                                />
                                                <span style={styles.programNameStyle}>
                                                    {/* program name */}
                                                    {item.name}
                                                </span>
                                            </div>
                                        :
                                        null
                                    )
                                    )
                                :
                                null
                            }
                        </div>
                    </>
                    :
                    null
                }
            </Modal>
        </ConfigProvider>
    )
}

export default TeamLearningStatusDetailDesktop