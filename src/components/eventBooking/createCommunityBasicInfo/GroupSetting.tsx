import React from 'react'
import { Form } from 'react-bootstrap'

const GroupSetting = () => {
  return (
    <div className='pt-4 group-setting-sec'>
        <div className='inner-group-setting'>
            <div className='ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4'>
                <div className='text-box'>
                    <h6>Co-ordinators Collaboration</h6>
                    <p>Group Co-ordinators can also initiate the discussion thread and polls</p>
                </div>
                <div className='right-box'>
                    <Form.Group className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2" controlId="exampleForm.ControlTextarea1">
                        <Form.Label className="d-none">Allow Multiple Selection</Form.Label>
                        <Form.Check type="switch" id="custom-switch" label="" />
                    </Form.Group>
                </div>
            </div>
            <div className='ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4'>
                <div className='text-box'>
                    <h6>Member’s Collaboration</h6>
                    <p>Group members can also initiate the discussion thread and polls.</p>
                </div>
                <div className='right-box'>
                    <Form.Group className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2" controlId="exampleForm.ControlTextarea1">
                        <Form.Label className="d-none">Allow Multiple Selection</Form.Label>
                        <Form.Check type="switch" id="custom-switch" label="" checked/>
                    </Form.Group>
                </div>
            </div>
            <div className='ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4'>
                <div className='text-box'>
                    <h6>Approval before Sharing</h6>
                    <p>Discussion threads or media needs to be approved by admin or co-ordinates first before going public.</p>
                </div>
                <div className='right-box'>
                    <Form.Group className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2" controlId="exampleForm.ControlTextarea1">
                        <Form.Label className="d-none">Allow Multiple Selection</Form.Label>
                        <Form.Check type="switch" id="custom-switch" label="" />
                    </Form.Group>
                </div>
            </div>
            <div className='ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4'>
                <div className='text-box'>
                    <h6>Set Cooldown Time</h6>
                    <p>Members need to wait before posting again after one post.</p>
                    <div className='btn-prise'>
                        <h5>Set Cooldown Duration</h5>
                        <span>5 Min</span>
                    </div>
                </div>
                <div className='right-box'>
                    <Form.Group className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2" controlId="exampleForm.ControlTextarea1">
                        <Form.Label className="d-none">Allow Multiple Selection</Form.Label>
                        <Form.Check type="switch" id="custom-switch" label="" />
                    </Form.Group>
                </div>
            </div>
            <div className='ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4'>
                <div className='text-box'>
                    <h6>Paid Joining</h6>
                    <p>Members need to pay joining fee to join the group.</p>
                    <div className='btn-prise'>
                        <h5>Set Joining Amount</h5>
                        <span>$ 20</span>
                    </div>
                </div>
                <div className='right-box'>
                    <Form.Group className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2" controlId="exampleForm.ControlTextarea1">
                        <Form.Label className="d-none">Allow Multiple Selection</Form.Label>
                        <Form.Check type="switch" id="custom-switch" label="" />
                    </Form.Group>
                </div>
            </div>
        </div>
    </div>
  )
}

export default GroupSetting