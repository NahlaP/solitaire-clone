import { IForm05 } from 'src/types/forms/form05-combined';

interface ChecklistItem {
  checked: boolean;
  label: string;
  comment?: string;
}

export function getGeneralArrangementLayout(data: IForm05): ChecklistItem[] {
  return [
    {
      checked: data.formFields.checklist1,
      label: 'Furniture Layout',
      comment: data.formFields.comments1,
    },
    {
      checked: data.formFields.checklist2,
      label: 'Shopwindow display',
      comment: data.formFields.comments2,
    },
    {
      checked: data.formFields.checklist3,
      label: 'Storage',
      comment: data.formFields.comments3,
    },
  ];
}

export function getServiceCounterDesignDetails(data: IForm05): ChecklistItem[] {
  return [
    {
      checked: data.formFields.checklist4,
      label: 'POS counter assembly blow up details with material/fin specs',
      comment: data.formFields.comments4,
    },
    {
      checked: data.formFields.checklist5,
      label: 'Lighting concept',
      comment: data.formFields.comments5,
    },
  ];
} 

export function getInteriorFinishes(data: IForm05): ChecklistItem[]{
    return [
        {
          checked: data.formFields.checklist6,
          label:
            'Built-up wall (self-supporting secondary wall details, large section drawings, fixing and support details)',
          comment: data.formFields.comments6,
        },
        {
          checked: data.formFields.checklist7,
          label:
            'Wall finishes- including blow up sections, junction/interfacing details with different materials',
          comment: data.formFields.comments7,
        },
        {
          checked: data.formFields.checklist8,
          label:
            'any built in wall units/features- full details, top and base fixing details, lighting',
          comment: data.formFields.comments8,
        },
        {
          checked: data.formFields.checklist9,
          label:
            'Waterproofing Details (as applicable for wet areas and unit with outdoor entry point)',
          comment: data.formFields.comments9,
        },
        {
          checked: data.formFields.checklist10,
          label: 'Floor finish and threshold finishes',
          comment: data.formFields.comments10,
        },
        {
          checked: data.formFields.checklist11,
          label: 'Sub-flooring details',
          comment: data.formFields.comments11,
        },
        {
          checked: data.formFields.checklist12,
          label: 'Ceiling finishes including features',
          comment: data.formFields.comments12,
        },
        {
          checked: data.formFields.checklist13,
          label: 'Ceiling levels/ ceiling feature drop levels',
          comment: data.formFields.comments13,
        },
        {
          checked: data.formFields.checklist14,
          label: 'Schedule of finishes',
          comment: data.formFields.comments14,
        },
        {
          checked: data.formFields.checklist15,
          label: 'Schedule of doors',
          comment: data.formFields.comments15,
        },
        {
          checked: data.formFields.checklist16,
          label: 'Branding elements & wall features',
          comment: data.formFields.comments16,
        },
        {
          checked: data.formFields.checklist17,
          label: 'Secondary signage',
          comment: data.formFields.comments17,
        },
      ];
}

export function getffeIndoorsFurnitureSchedule (data: IForm05): ChecklistItem[] {
    return [
        {
          checked: data.formFields.checklist18,
          label: 'specification/technical data sheets with supplier information',
          comment: data.formFields.comments18,
        },
        {
          checked: data.formFields.checklist19,
          label: 'photos & references',
          comment: data.formFields.comments19,
        },
        {
          checked: data.formFields.checklist20,
          label: 'Lighting selection for Retail areas, shopwindows/DCZ, Storage',
          comment: data.formFields.comments20,
        },
        {
          checked: data.formFields.checklist21,
          label: 'specification/technical data sheets with supplier information',
          comment: data.formFields.comments21,
        },
        {
          checked: data.formFields.checklist22,
          label: 'samples',
          comment: data.formFields.comments22,
        },
        {
          checked: data.formFields.checklist23,
          label: 'Lighting LUX level REPORT including color temperature',
          comment: data.formFields.comments23,
        },
      ];
}

export function getshopfrontWindowDisplayDesignControlZone(data: IForm05): ChecklistItem[] {
    return [
        {
          checked: data.formFields.checklist24,
          label: 'Type of closure, fixing and support details',
          comment: data.formFields.comments24,
        },
        {
          checked: data.formFields.checklist25,
          label: 'lighting selection, layout and specification',
          comment: data.formFields.comments25,
        },
        {
          checked: data.formFields.checklist26,
          label: 'photos & references',
          comment: data.formFields.comments26,
        },
        {
          checked: data.formFields.checklist27,
          label: 'Lighting selection for shop windows, design control zones',
          comment: data.formFields.comments27,
        },{
          checked: data.formFields.checklist28,
          label: 'specification/technical data sheets with supplier information',
          comment: data.formFields.comments28,
        },{
          checked: data.formFields.checklist29,
          label: 'samples',
          comment: data.formFields.comments29,
        },{
          checked: data.formFields.checklist30,
          label: 'Lighting LUX level REPORT including color temperature',
          comment: data.formFields.comments30,
        },
      ];
}

export function getShopfrontSignageDesign(data: IForm05): ChecklistItem[] {
    return [
        {
          checked: data.formFields.checklist31,
          label: 'signage details and specifications',
          comment: data.formFields.comments31,
        },
        {
          checked: data.formFields.checklist32,
          label: 'installation, fixing, mounting details',
          comment: data.formFields.comments32,
        },
        {
          checked: data.formFields.checklist33,
          label: 'full scale mock up print/template required on site for review',
          comment: data.formFields.comments33,
        },
        {
          checked: data.formFields.checklist34,
          label: 'illuminated sample letter',
          comment: data.formFields.comments34,
        },
      ];
}

export function getInterfacingDetails(data: IForm05): ChecklistItem[] {
    return [
        {
          checked: data.formFields.checklist35,
          label: 'Threshold',
          comment: data.formFields.comments35,
        },
        {
          checked: data.formFields.checklist36,
          label: 'Floor junction details',
          comment: data.formFields.comments36,
        },
        {
          checked: data.formFields.checklist37,
          label: 'Secondary wall liner',
          comment: data.formFields.comments37,
        },
        {
          checked: data.formFields.checklist38,
          label: 'Ceiling levels and support details',
          comment: data.formFields.comments38,
        },
        {
          checked: data.formFields.checklist39,
          label: 'Sub flooring details (to follow landlord standard details)',
          comment: data.formFields.comments39,
        },
        {
          checked: data.formFields.checklist40,
          label: 'Structural if required',
          comment: data.formFields.comments40,
        },
      ];
}

// SECTION A

export function getDrawingSubmittalChecklist(data: IForm05): ChecklistItem[] {
    return [
        {
          checked: data.formFields.checklist41,
          label: 'A. 1 Set of all drawings (hard copy) on A3 size & 1 soft copy in PDF',
        },
        {
          checked: data.formFields.checklist42,
          label: 'B. All Drawings are fully dimensioned (metric)',
        },
        {
          checked: data.formFields.checklist43,
          label: 'C. All Drawings are fully referenced in English',
        },
        {
          checked: data.formFields.checklist44,
          label: 'D. Line shops and restaurants use: 1/50 scale',
        },
        {
          checked: data.formFields.checklist45,
          label: 'E. Materials are clearly referenced on drawings. Sample Board does not exceed 50cmx35cm (use more than 1 if required)',
        },
        {
          checked: data.formFields.checklist46,
          label: 'F. Actual materials sample to be included submit 1 Set',
        },
        {
          checked: data.formFields.checklist47,
          label: 'G. Names of actual manufactures to be included',
        },
        {
          checked: data.formFields.checklist48,
          label: 'H. Structural & Services Assessment',
        },
        {
          checked: data.formFields.checklist49,
          label: 'I. Tenant Variation Request (TVR) if any',
        },
        {
          checked: data.formFields.checklist50,
          label: 'J. Furniture layout plan with merchandising & services* (DB & FACP) 1:50 scale*',
        },
        {
          checked: data.formFields.checklist51,
          label: 'K. Flooring Plan* 1:50 scale (except anchors)*',
        },
        {
          checked: data.formFields.checklist52,
          label: 'L. Reflected Ceiling Plan with lighting and AC Diffuser, smoke detectors, sprinklers, speakers - 1:50 scale*',
        },
        {
          checked: data.formFields.checklist53,
          label: 'M. Interior section elevations (all) - 1:50 scale',
        },
        {
          checked: data.formFields.checklist54,
          label: 'N. Full details in large scale drawings (junction details, termination details, fixing and support details) for walls, sub-flooring, flooring, joinery items, ceiling/ceiling features, information on menu if applicable, branding details, etc.',
        },
        {
          checked: data.formFields.checklist55,
          label: 'O. Shopfront workshop drawings- including SIGNAGE installation details & interface details with Landlord finishes-1:20 scale',
        },
        {
          checked: data.formFields.checklist56,
          label: 'P. Signage package (interior, shopfront & exterior) including package for submittal to statutory Authorities for approval - 1:20 scale.',
        },
        {
          checked: data.formFields.checklist57,
          label: 'Q. Shopfront sections (at least 1 through entrance and 1 through window display) - 1:50 scale',
        },
        {
          checked: data.formFields.checklist58,
          label: 'R. Updated Shopfront - 3D Image in color Material sample board - maximum 50cm x 35 cm*',
        },
        {
          checked: data.formFields.checklist59,
          label: 'S. Schedule of material finishes as referenced in the drawings*, structural calculations for special requirements, glazing, heavy equipment, safe, etc.',
        },
        {
          checked: data.formFields.checklist60,
          label: 'T. Updated Interior - 3D Images',
        },
        {
          checked: data.formFields.checklist61,
          label: 'U. Interior Furniture and texture details',
        },        
      ];
}