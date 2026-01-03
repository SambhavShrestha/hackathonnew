import React from 'react';
import { loanHistory } from '../data/dummydata.js';
import LoanCard from '../components/LoanCard.jsx';

const ActiveLoans = () => {
  const currentMemberId = 1; // logged-in member
  const myLoanHistory = loanHistory.filter(
    (loan) => loan.memberId === currentMemberId
  );

  return (
    // Add left margin for sidebar and top padding for fixed navbar
    <div className="ml-64 md:ml-40 px-4 pt-28">
      <h2 className="text-xl font-bold mb-4 text-center">
        My Loan History
      </h2>

      {myLoanHistory.length === 0 ? (
        <p className="text-center text-gray-500">No past loans found.</p>
      ) : (
        <div className="space-y-4 max-w-6xl mx-auto">
          {myLoanHistory.map((loan) => (
            <LoanCard key={loan.id} loan={loan} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ActiveLoans;
