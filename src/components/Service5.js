import React from 'react';
import team1 from '../images/team1.jpg';
import team2 from '../images/team2.png';
import team3 from '../images/team3.jpg';
import team4 from '../images/team4.jpg';
import './Service5.css'; 
export default function Service5() {
  const teamMembers = [
    { img: team1, role: "Kitchen Cleaner", name: "Joe Jackson" },
    { img: team2, role: "House Cleaner", name: "Bill Clinton" },
    { img: team3, role: "Office Cleaner", name: "Dani Warne" },
    { img: team4, role: "Door Cleaner", name: "Aaron Finch" },
  ];

  return (
    <section className="team-section py-5 bg-light">
      <div className="container text-center">
        <h6 className="text-success">Our Team</h6>
        <h2 className="fw-bold mb-5">
          Talented Members Ready To <br /> Start Your Project
        </h2>
        <div className="row g-4">
          {teamMembers.map((member, index) => (
            <div key={index} className="col-lg-3 col-md-6 col-sm-12">
              <div className="card border-0 shadow-sm team-card">
                <img
                  src={member.img}
                  alt={member.name}
                  className="card-img-top team-img"
                />
                <div className="card-body text-start">
                  <p className="text-success fw-semibold mb-1">{member.role}</p>
                  <h5 className="fw-bold mb-0">{member.name}</h5>
                  <div className="float-end">
                    <i className="fas fa-share-nodes text-secondary"></i>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
