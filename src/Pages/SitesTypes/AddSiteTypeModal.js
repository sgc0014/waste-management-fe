import { Modal, Form, Row, Col, Button } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { CheckIsItAccessible, containsForbiddenSymbols } from '../../Helper';
import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

function AddSiteTypeModal(props) {
  const {t:translate} = useTranslation()

  return (
    <Modal
      className="new-wastemgmt-model"
      show={props.show}
      onHide={props.handleClose}
      dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
    >
      <Modal.Header closeButton>
        <Modal.Title>{translate('Add_Site_Type')}</Modal.Title>
      </Modal.Header>
      <Modal.Body
        dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
      >
        <Form>
          <Row>
            <Col lg={6}>
              <Form.Group className="zone-type-name" controlId="">
                <Form.Label>
                  {translate('Site_Type_Name')}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder={translate('Name_Here')}
                  value={props.siteTypesName}
                  onChange={(e) => {
                    if (containsForbiddenSymbols(e.target.value)) {
                      toast.error(
                        translate(
                          "Forbidden symbol detected in name. Please remove it"
                        )
                      );
                    }
                    props.setSiteTypesName(e.target.value)}}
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
                    value={props.siteTypesDescription}
                    onChange={(e) =>
                      props.setSiteTypesDescription(e.target.value)
                    }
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
                  options={props?.CustomersOptions}
                  displayValue="customer_name"
                  selectedValues={props.Customers}
                  onSelect={(data) => props.setCustomers(data)}
                  onRemove={(data) => props.setCustomers(data)}
                />
              </Col>
            )}
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer
        dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
      >
        <div className="model-footer-left">
          <Button className="btn-null" variant="" onClick={props.handleClose}>
            {translate('Cancel')}
          </Button>
        </div>
        <div className="model-footer-right">
          <Button
            className="btn-outline"
            variant=""
            onClick={() =>{
              if (containsForbiddenSymbols(props.siteTypesName)) {
                toast.error(
                  translate(
                    "Forbidden symbol detected in name. Please remove it"
                  )
                );
                return;
              }
              props.createSiteTypes('save&add')}}
          >
            {translate('Save_&_Add_Another')}
          </Button>
          <Button
            className="btn-fill"
            variant=""
            onClick={() => {
              if (containsForbiddenSymbols(props.siteTypesName)) {
                toast.error(
                  translate(
                    "Forbidden symbol detected in name. Please remove it"
                  )
                );
                return;
              }
              props.createSiteTypes('save')}}
          >
            {translate('Save')}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default AddSiteTypeModal;
