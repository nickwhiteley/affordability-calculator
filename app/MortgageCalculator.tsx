"use client"
import React, { useEffect, useState, FormEvent, ChangeEvent } from 'react';

const MortgageCalculator: React.FC = (props) => {
  
  const [interestRate, setInterestRate] = useState<number>(4);
  const [productFee, setProductFee] = useState<number>(0);
  const [addFeeToLoan, setAddFeeToLoan] = useState<string>('yes');

  const [mortgageTerm, setMortgageTerm] = useState<number>(20);
  const [productTerm, setProductTerm] = useState<string>('2');
  const [monthlyRent, setMonthlyRent] = useState<number>(0);
  const [applicantType, setApplicantType] = useState<string>('individual');
  const [applicantTax, setApplicantTax] = useState<string>('basic');
  const [repaymentType, setRepaymentType] = useState<string>('interest_only');
  const [doRecalc, setDoRecalc] = useState(false);
  const [sum, setSum] = useState<number | null>(null);

  let productRiskWeight = 0;
  

  React.useEffect(() => {
    if (doRecalc) {
      console.log(`do update sum ${sum}`);
 
      setDoRecalc(false);
    }
  }, [doRecalc])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    //criteriaChange();
  };

  // This uses local parameters as the globals change after the re-render.
  const criteriaChange = (_monthlyRent: Number, _applicantTax: String, 
      _productTerm: String, _applicantType: String, _interestRate: Number ) => {
    console.log(' Rent: ' +  _monthlyRent +'\n', 
      'Term: ' + _productTerm +'\n', 
      'Type: ' + _applicantType +'\n', 
      'Interest: ' + _interestRate +'\n', 
      'Tax: ' + _applicantTax +'\n');
    if (_productTerm == '5') {
      if (_applicantType == 'company' || _applicantTax == 'basic') {
        productRiskWeight = 1.25
      } else {
        productRiskWeight = 1.4
      }
    } else if (_productTerm == '2') {
      if (_applicantType == 'company' || _applicantTax == 'basic') {
        productRiskWeight = 1.8382353
      } else {
        productRiskWeight = 2.0588235
      }
    }
    //console.log(productRiskWeight);
    const total = _monthlyRent/productRiskWeight/_interestRate*100*12

    setSum(total);
  }

  const handleChange =
    (setter: React.Dispatch<React.SetStateAction<number>> ) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setter(Number(e.target.value));

      criteriaChange(monthlyRent, applicantTax, productTerm, applicantType, interestRate);
    };

  const handleSelectChange =
    (setter: React.Dispatch<React.SetStateAction<string>>) =>
    (e: ChangeEvent<HTMLSelectElement>) => {
      setter(e.target.value);
     // criteriaChange();
    };


  const handleApplicantTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setApplicantType(e.target.value);
    criteriaChange(monthlyRent, applicantTax, productTerm, e.target.value, interestRate);
  };

  const handleApplicantTaxChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setApplicantTax(e.target.value);
    criteriaChange(monthlyRent, e.target.value, productTerm, applicantType, interestRate);
  };

  const handleProductTermChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setProductTerm(e.target.value);
    criteriaChange(monthlyRent, applicantTax, e.target.value, applicantType, interestRate);
  };  

  const handleInterestRateChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInterestRate(Number(e.target.value));
    criteriaChange(monthlyRent, applicantTax, productTerm, applicantType, Number(e.target.value));
  };

  const handleProductFeeChange = (e: ChangeEvent<HTMLInputElement>) => {
    setProductFee(Number(e.target.value));
    criteriaChange(monthlyRent, applicantTax, productTerm, applicantType, interestRate);
  };
  

  const handleAddFeeToLoanChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setAddFeeToLoan(e.target.value);
    criteriaChange(monthlyRent, applicantTax, productTerm, applicantType, interestRate);
  };  

  const handleRepaymentTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setRepaymentType(e.target.value);
    criteriaChange(monthlyRent, e.target.value, productTerm, applicantType, interestRate);
  };  

  const handleMortgageTermChange = (e: ChangeEvent<HTMLInputElement>) => {
    // does nothing
    setMortgageTerm(Number(e.target.value));
    criteriaChange(monthlyRent, applicantTax, productTerm, applicantType, interestRate);
  };

  const handleRentChange = (e: ChangeEvent<HTMLInputElement>) => {
    setMonthlyRent(Number(e.target.value));
    criteriaChange(Number(e.target.value), applicantTax, productTerm, applicantType, interestRate);
  };

  if (props.showMe != "true") {
    return 
  }
  return (
    <div id="mortgage_calculator" 
      style={{ fontFamily: 'Arial', padding: '20px', 
        position: 'fixed', width: '30em', left: 'auto', 
        right: 0, top: 0, height: '100%', background: '#ddebe9' }}
    >
      <style>{'.mortgage_calculator,select, input{background-color:var(--secondary)}button:hover,select,input:focus{box-shadow:4px 4px 0 var(--primary)}.divider,h1,label{color:var(--primary);font-weight:700}.divider,button,h1,label{font-weight:700}:root{--primary:#000000;--secondary:#FFFFFF;--accent:#FF5E5B;--shadow:8px 8px 0px var(--primary)}*{margin:0;padding:0;box-sizing:border-box;font-family:"Courier New",monospace}.mortgage_calculator{width:100%;max-width:400px;border:1px solid var(--primary);padding:40px 30px;box-shadow:var(--shadow);position:relative;border-radius:12px}.mortgage_calculator::before{content:"";position:absolute;top:6px;left:6px;right:-6px;bottom:-6px;border:1px solid var(--primary);z-index:-1;border-radius:12px}h1{margin-bottom:30px;font-size:28px;text-align:center}button,input{width:100%;border:2px solid var(--primary);font-size:16px;transition:.3s}.input-group{margin-bottom:20px;position:relative}label{display:block;margin-bottom:8px}input{padding:12px 15px;outline:0}button{padding:12px;background-color:var(--accent);color:var(--secondary);cursor:pointer;margin-top:10px}button:hover{transform:translate(-2px,-2px)}.divider{display:flex;align-items:center;margin:25px 0}.divider::after,.divider::before{content:"";flex:1;border-bottom:2px solid var(--primary);margin:0 10px} '}</style>
      <h1>Can they afford it?</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="applicant_type">Borrower type</label>
        <select 
          name="applicant_type" 
          id="applicant_type"
          defaultValue={applicantType}
          onChange={handleApplicantTypeChange}
        >
          <option value="individual">Individual</option>
          <option value="company">Limited company</option>
        </select>

        <label htmlFor="applicant_tax">Highest tax-rate of all applicants</label>
        <select 
          name="applicant_tax" 
          id="applicant_tax"
          defaultValue={applicantTax}
          onChange={handleApplicantTaxChange}
        >
          <option value="basic">Basic rate</option>
          <option value="higher">Higher rate</option>
          <option value="additional">Additional rate</option>
        </select>
        <label htmlFor="product_term">Product term</label>
        <select 
          name="product_term" 
          id="product_term"
          defaultValue={productTerm}
          onChange={handleProductTermChange}
        >
          <option value="2">2 year</option>
          <option value="5">5 year</option>
        </select>
        <label htmlFor="interest_rate">Product interest rate</label>
        <input
          id="interest_rate"
          type="number"
          value={interestRate}
          onChange={handleInterestRateChange}
          placeholder="Interest rate"
          required
        />
        <label htmlFor="product_fee">Product fee</label>
        <input
          id="product_fee"
          type="number"
          value={productFee}
          onChange={handleProductFeeChange}
          placeholder="Fee"
          required
        />
        <label htmlFor="add_fee_to_loan">Will you be adding the product fee to the loan?</label>
        <select 
          name="add_fee_to_loan" 
          id="add_fee_to_loan"
          defaultValue={addFeeToLoan}
          onChange={handleAddFeeToLoanChange}>
          <option value="yes">Yes</option>
          <option value="no">no</option>
        </select>
        <label htmlFor="repayment_type">Repayment type</label>
        <select 
          name="repayment_type" 
          id="repayment_type"
          defaultValue={repaymentType}
          onChange={handleRepaymentTypeChange}>
          <option value="interest_only">Interest Only</option>
          <option value="repayment">Repayment</option>
        </select>
        <label htmlFor="mortgage_term">Mortgage term (years)</label>
        <input
          id="mortgage_term"
          type="number"
          value={mortgageTerm}
          onChange={handleMortgageTermChange}
          placeholder="Term"
          required
        />
        <label htmlFor="monthly_rent">Estimated montly rent</label>
        <input
          id="monthly_rent"
          type="number"
          value={monthlyRent}
          onChange={handleRentChange}
          placeholder="Rental income"
          required
        />
        <br /><br />
        
      </form>

      {sum !== null && <h1>Maximum borrowing: £{
        new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(sum)
      }</h1>}
    </div>
  );
};

export default MortgageCalculator;
