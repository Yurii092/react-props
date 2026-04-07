import React from "react";
import styled from "styled-components";

const Card = styled.div`
  width: 300px;
  padding: 20px;
  border-radius: 15px;
  text-align: center;
  background: #f5f5f5;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  margin: 50px auto;
`;

const Image = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
`;

const Name = styled.h2`
  margin: 15px 0 10px;
`;

const Description = styled.p`
  color: #555;
`;

const Button = styled.button`
  margin-top: 15px;
  padding: 10px 20px;
  border: none;
  border-radius: 10px;
  background-color: #007bff;
  color: white;
  cursor: pointer;

  &:hover {
    background-color: #0056b3;
  }
`;

function ProfileCard() {
  return (
    <Card>
      <Image src="https://i.pravatar.cc/100" />
      <Name>Yura</Name>
      <Description>React студент 🚀</Description>
      <Button>Підписатися</Button>
    </Card>
  );
}

export default ProfileCard;