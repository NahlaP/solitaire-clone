export type TrackerRecord = {
  SN: number;
  UnitId: string;
  LEASING_INFORMATION: {
    TCDMM_MEP: string;
    Retailer_Group: string;
    Parent_Co_Name: string;
    Unit_Type: string;
    Unit_No: string;
    Shop_Trade_Name: string;
    Zone: string;
    PTLF_Received: string;
    FORM_1_Received: string;
    Fit_Out_Days: string;
    NLA_LOD_SQM: string;
    Contact_TAR: string;
  };
  KICK_OFF: {
    ARCH_KOM: string;
    MEP_KOM: string;
    Designer_Appointed: string;
  };
  DESIGN_APPROVAL_STATUS: {
    sub_groups: {
      Concept_Design: {
        PCD: string;
        SUBMN_date: string;
        Rev: string;
        Reviewed_Approved: string;
      };
      Detail_Design_MEP: {
        Milestone_MS2_DD_Lease_Date: string;
        SUBMN_date: string;
        Rev: string;
        Approved: string;
      };
      Detail_Design_ARCH: {
        SUBMN_date: string;
        Rev: string;
        Reviewed_Approved2: string;
      };
    };
  };
  TVR: {
    Signage_Design_Sample_Approved: string;
    Installed: string;
    NTP_PI_Issued: string;
    Date_Paid: string;
    Completed: string;
  };
  FIT_OUT_STATUS: {
    Contractor_Appointed: string;
    Site_Mobilization_NOC_Issued: string;
    Milestone_MS3_Lease_Est_FO_HO_Date: string;
    Actual_Handover_Date: string;
    Actual_Start_On_Site: string;
    Ceiling_Closure_Approval: string;
    Final_Ceiling_Lighting: string;
    Facade_Signage_Comp_Date: string;
    Millworks_Completion: string;
    Roof_Equipment_Heavy_Lifitng: string;
  };
  AUTHORITY_APPROVAL_STATUS: {
    sub_groups: {
      CIVIL_DEFENSE: {
        FLS_Approved_Comp_Cert: string;
        LPG_Approved_Comp_Cert: string;
        LPG_Supply_Energized: string;
      };
      MUNICIPALITY: {
        Elec_MEGGER_Insp_Approved: string;
        Electricity_Energized: string;
        LL_NOC_Issued: string;
        Decor_Permit_Dwg_Approved: string;
      };
    };
  };
  MISCELLANEOUS_FIELDS: {
    Site_Progress: string;
    Building_Opening_Date: string;
    Fit_out_Completion_Date: string;
    Actual_Trade_Date_2: string;
    Comments_Delivery: string;
    Comments_Design_Summary: string;
    Hoarding_Status: string;
  };
  notes: string;
};

export type TrackerData = TrackerRecord[];

export type FlatTrackerRecord = {
  sn: number;
  tcCode: string;
  unitType: string;
  unitNo: string;
  shopName: string;
  zone: string;
  ptlfReceived: string;
  fitOutDays: number | string;
  nlaLod: number | string;
  contactTar: string;
  archKom: string;
  mepKom: string;
  designerAppointed: string;
  blank: string;
  pcd: string;
  submitDate1: string;
  rev1: number | string;
  reviewed1: string;
  milestone2: string;
  submitDate2: string;
  rev2: number | string;
  approved2: string;
  submitDate3: string;
  rev3: number | string;
  reviewed2: string;
  signageApproved: string;
  installed: string;
  ntpPiIssued: string;
  datePaid: string;
  completed: string;
  contractorAppointed: string;
  siteMobilization: string;
  milestone3: string;
  actualHandover: string;
  actualStart: string;
  ceilingClosure: string;
  finalCeiling: string;
  facadeSignage: string;
  millworks: string;
  roofEquipment: string;
  flsApproved: string;
  lpgApproved: string;
  lpgSupply: string;
  elecMegger: string;
  electricityEnergized: string;
  llNocIssued: string;
  decorPermit: string;
  siteProgress: string;
  buildingOpening: string;
  fitoutCompletion: string;
  commentsDelivery: string;
  commentsDesign: string;
  hoardingStatus: string;
  [key: string]: string | number;
};

export type FlatTrackerData = FlatTrackerRecord[];
