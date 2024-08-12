import { Modal, Form, Row, Col, FloatingLabel, Button } from 'react-bootstrap';
import { CheckIsItAccessible, containsForbiddenSymbols } from '../../Helper';
import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

function ViewSiteTypeModal(props) {
  const {t:translate} = useTranslation()

  return (
    <Modal
      className="new-wastemgmt-model"
      show={props.showEdit}
      onHide={props.handleEditClose}
      dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
    >
      <Modal.Header closeButton>
        {props.viewAction && (
          <>
            <Modal.Title>{translate('View_Region_Type')}</Modal.Title>
          </>
          //
        )}
        {props.editAction && (
          <>
            <Modal.Title>{translate('Edit_Region_Type')}</Modal.Title>
          </>
          //
        )}
      </Modal.Header>
      <Modal.Body
        dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
      >
        <Form>
          <Row>
            <Col lg={6}>
              <Form.Group className="zone-type-name" controlId="">
                <Form.Label>
                  {translate('Region_Type_Name')}
                  <span className="require-star">*</span>{' '}
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder={translate("Name_Here")}
                  // defaultValue={nameEdit}
                  value={props.nameEdit}
                  onChange={(e) => {
                    if (containsForbiddenSymbols(e.target.value)) {
                      toast.error(
                        translate(
                          "Forbidden symbol detected in name. Please remove it"
                        )
                      );
                     
                    }
                    props.setNameEdit(e.target.value)}}
                  readOnly={props.viewAction}
                />
              </Form.Group>
            </Col>

            <Col lg={12}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>{translate('Description')} </Form.Label>
                <FloatingLabel controlId="floatingTextarea2">
                  <Form.Control
                    as="textarea"
                    placeholder="Short_Description_Here_(50_words)"
                    style={{ height: '100px' }}
                    // defaultValue={
                    //   nameDescriptionEdit
                    // }
                    value={props.nameDescriptionEdit}
                    onChange={(e) => props.setDescriptionEdit(e.target.value)}
                    readOnly={props.viewAction}
                  />
                </FloatingLabel>
              </Form.Group>
            </Col>
            {CheckIsItAccessible('assignCustomer', 'customer') && (
              <Col lg={12}>
                <Form.Label>
                  {translate('Assign_Customer(s)_to_Site(s)')}
                  <span className="require-star">*</span>
                </Form.Label>
                <CustomMultiSelect
                  options={props.allCustomerNamesList}
                  displayValue="customer_name"
                  selectedValues={props.Customers}
                  onSelect={(data) => props.setCustomers(data)}
                  onRemove={(data) => props.setCustomers(data)}
                />
              </Col>
            )}
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>{translate('Created_by')}</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Admin 23-08-2022"
                  // value={createdBy}
                  readOnly={props.viewAction}
                />
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer
        dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
      >
        <div className="model-footer-left">
          <Button
            className="btn-null"
            variant=""
            onClick={props.handleEditClose}
          >
            {translate('Cancel')}
          </Button>
        </div>
        <div className="model-footer-right">
          {!props.viewAction && !props.editAction ? (
            <Button className="btn-outline" variant="">
              {translate('Save_&_Add_Another')}
            </Button>
          ) : (
            ''
          )}
          {CheckIsItAccessible('delete', 'zonetype') && (
            <Button
              className="btn-outline"
              variant=""
              onClick={() => props.handleLocationTypeDelete(props.editId)}
            >
              {translate('Delete')}
            </Button>
          )}
          {!props.viewAction ? (
            <Button
              className="btn-fill"
              variant=""
              onClick={()=>{
                if (containsForbiddenSymbols(props.nameEdit)) {
                  toast.error(
                    translate(
                      "Forbidden symbol detected in name. Please remove it"
                    )
                  );
                  return;
                }
                props.editSiteType()}}
            >
              {translate('Save')}
            </Button>
          ) : (
            CheckIsItAccessible('change', 'zonetype') && (
              <Button
                className="btn-fill"
                variant=""
                onClick={() => {
                  if (containsForbiddenSymbols(props.nameEdit)) {
                    toast.error(
                      translate(
                        "Forbidden symbol detected in name. Please remove it"
                      )
                    );
                    return;
                  }
                  props.handleLocationEdit(props.editId, 'Edit');
                }}
              >
                {translate('Edit')}
              </Button>
            )
          )}
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default ViewSiteTypeModal;
