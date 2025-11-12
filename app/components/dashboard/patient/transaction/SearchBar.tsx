import React from "react";
import styled from "@emotion/styled";

const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #e0e0e0; /* Light gray border */
  border-radius: 12px; /* Rounded corners for the whole bar */
  overflow: hidden; /* Ensures inner elements respect border-radius */
  width: 100%;
  max-width: 500px; /* Adjust as needed */
  background-color: #fff;
`;

const InputWrapper = styled.div`
  display: flex;
  align-items: center;
  flex-grow: 1;
  padding: 8px 12px;
`;

const SearchIcon = styled.svg`
  margin-right: 8px;
  color: #a0a0a0; /* Gray color for the icon */
  width: 20px;
  height: 20px;
`;

const SearchInput = styled.input`
  border: none;
  outline: none;
  flex-grow: 1;
  font-size: 16px;
  color: #333;

  &::placeholder {
    color: #a0a0a0; /* Gray color for placeholder */
  }
`;

const SearchButton = styled.button`
  background-color: #6a4c93; /* Purple color */
  color: #fff;
  border: none;
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  border-top-right-radius: 8px;
  border-bottom-right-radius: 8px;
  transition: background-color 0.2s ease-in-out;

  &:hover {
    background-color: #5a3d7a; /* Darker purple on hover */
  }
`;

const SearchBar = () => {
  return (
    <SearchContainer>
      <InputWrapper>
        <SearchIcon
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </SearchIcon>
        <SearchInput type="text" placeholder="Search" />
      </InputWrapper>
      <SearchButton>Search</SearchButton>
    </SearchContainer>
  );
};

export default SearchBar;
