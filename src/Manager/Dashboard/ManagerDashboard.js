import React from 'react'

//Card css
import cardstyles from '../../SuperAdmin/styles/Leads/OverView.module.css'

//Tab Table
import styles from '../../SuperAdmin/styles/SADashboard/SADashboard.module.css'
import { Col, Row, Tab, Tabs } from 'react-bootstrap'

import Lead from './ClientRenewalTerminationTab/Lead';
import Project from './ClientRenewalTerminationTab/Project';
import Renewal from './ClientRenewalTerminationTab/Renewal';
import Task from './ClientRenewalTerminationTab/Task';

//Graph
import RevenueDeptVertBarGraph from './Graphs/RevenueDeptVertBarGraph';

function ManagerDashboard() {
  return (
    
      <>

{/* Card */}
<div className={cardstyles.card_main_div}>
{/* Today Lead */}
<div className={cardstyles.card_div}>
<div className={cardstyles.card_title_amt_div}>
  <p className={cardstyles.card_title}>
  Today Lead
  </p> 

  <p className={cardstyles.card_amt}>
  10
  </p> 
  </div>

 
</div>

{/* Assigned Lead */}
<div className={cardstyles.card_div}>
<div className={cardstyles.card_title_amt_div}>
  <p className={cardstyles.card_title}>
  Assigned Lead
  </p> 

  <p className={cardstyles.card_amt}>
  20
  </p> 
  </div>

</div>

{/* Pending Task */}
<div className={cardstyles.card_div}>
<div className={cardstyles.card_title_amt_div}>
  <p className={cardstyles.card_title}>
  Pending Task
  </p> 

  <p className={cardstyles.card_amt}>
  30
  </p> 
  </div>
</div>

{/* On Going Project */}
<div className={cardstyles.card_div}>
<div className={cardstyles.card_title_amt_div}>
  <p className={cardstyles.card_title}>
  On Going Project
  </p> 

  <p className={cardstyles.card_amt}>
  30
  </p> 
  </div>
</div>
</div>
{/* End of Card */}


{/* Graph and Dughtnut */}
<Row className='m-0'>
    <Col lg={7} className={`${styles.dash_line_graph_left_col} ps-lg-0`}>
    {/* Tab */}
{/* Tab */}
<div className={styles.tbl_graph_div}>
      <Tabs
      defaultActiveKey="leads"
      className={styles.dash_tab}
    >
      <Tab eventKey="leads" title="Leads">
      <Lead/>
      </Tab>
      <Tab eventKey="project" title="Project">
       <Project/>
        
      </Tab>

      <Tab eventKey="renewal" title="Renewal">
       <Renewal/>
        
      </Tab>

      <Tab eventKey="task" title="Task">
       <Task/>
        
      </Tab>
      
    </Tabs>
      </div>
     
    </Col>

    <Col lg={5} className='pe-lg-0'>
    <div className={styles.dash_line_graph_main_div}>
      
    <RevenueDeptVertBarGraph/>
     
     </div>
    </Col>
   </Row>
</>
   
  )
}

export default ManagerDashboard
