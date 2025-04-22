import React from 'react'

//Card css
import cardstyles from '../../SuperAdmin/styles/Leads/OverView.module.css'

//Tab Table
import styles from '../../SuperAdmin/styles/SADashboard/SADashboard.module.css'
import { Tab, Tabs } from 'react-bootstrap'

import NewLead from './ClientRenewalTerminationTab/NewLead';
import FollowUpLead from './ClientRenewalTerminationTab/FollowUpLead';

function SalesDashboard() {
  return (
    <>
      <>

{/* Card */}
<div className={cardstyles.card_main_div}>
{/* Leads */}
<div className={cardstyles.card_div}>
<div className={cardstyles.card_title_amt_div}>
  <p className={cardstyles.card_title}>
  New Leads
  </p> 

  <p className={cardstyles.card_amt}>
  10
  </p> 
  </div>

 
</div>

{/* Follow Up */}
<div className={cardstyles.card_div}>
<div className={cardstyles.card_title_amt_div}>
  <p className={cardstyles.card_title}>
  Follow Up
  </p> 

  <p className={cardstyles.card_amt}>
  20
  </p> 
  </div>

</div>

{/* Lost */}
<div className={cardstyles.card_div}>
<div className={cardstyles.card_title_amt_div}>
  <p className={cardstyles.card_title}>
  Lost Lead
  </p> 

  <p className={cardstyles.card_amt}>
  30
  </p> 
  </div>
</div>

{/* Closed */}
<div className={cardstyles.card_div}>
<div className={cardstyles.card_title_amt_div}>
  <p className={cardstyles.card_title}>
  Lost Lead
  </p> 

  <p className={cardstyles.card_amt}>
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
