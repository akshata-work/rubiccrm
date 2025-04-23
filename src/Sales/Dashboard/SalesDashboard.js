import React from 'react'

//Css
import styles from '../styles/Dashboard/Dashboard.module.css'

import { Tab, Tabs } from 'react-bootstrap'

import NewLead from './ClientRenewalTerminationTab/NewLead';
import FollowUpLead from './ClientRenewalTerminationTab/FollowUpLead';

function SalesDashboard() {
  return (
    <>
      <>

{/* Card */}
<div className={styles.card_main_div}>
{/* Leads */}
<div className={styles.card_div}>
<div className={styles.card_title_amt_div}>
  <p className={styles.card_title}>
  New Leads
  </p> 

  <p className={styles.card_amt}>
  10
  </p> 
  </div>

 
</div>

{/* Follow Up */}
<div className={styles.card_div}>
<div className={styles.card_title_amt_div}>
  <p className={styles.card_title}>
  Follow Up
  </p> 

  <p className={styles.card_amt}>
  20
  </p> 
  </div>

</div>

{/* Lost */}
<div className={styles.card_div}>
<div className={styles.card_title_amt_div}>
  <p className={styles.card_title}>
  Lost Lead
  </p> 

  <p className={styles.card_amt}>
  30
  </p> 
  </div>
</div>

{/* Closed */}
<div className={styles.card_div}>
<div className={styles.card_title_amt_div}>
  <p className={styles.card_title}>
  Lost Lead
  </p> 

  <p className={styles.card_amt}>
  30
  </p> 
  </div>
</div>
</div>
{/* End of Card */}

{/* Tab */}
<div className={styles.tbl_graph_div}>
      <Tabs
      defaultActiveKey="new_leads"
      className={styles.dash_tab}
    >
      <Tab eventKey="new_leads" title="New Leads">
      <NewLead/>
      </Tab>
      <Tab eventKey="follow_up" title="Follow Up Leads">
       <FollowUpLead/>
        
      </Tab>
      
    </Tabs>
      </div>
</>
    </>
  )
}

export default SalesDashboard
