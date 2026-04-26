import Header from "../components/Header"
import UserList from "../components/UserList"
import { users } from "../mockData/userData"
import React, {useState} from "react";

function Home() {
  const [userList, setUserList] = useState(users);

  const handleFilter = (status) => {
    const filteredUsers = users.filter((user) => {
      if(status.toLowerCase() === "all") return true;
      return user.status.toLowerCase() === status.toLowerCase();
    });
    setUserList(filteredUsers);
  }

  const handleSearch = (searchValue) => {
    const searchedUsers = users.filter((user) => {
      return user.name.toLowerCase().includes(searchValue.toLowerCase());
    });
    setUserList(searchedUsers);
  };

  return (
    <>
      <Header handleFilter={handleFilter} handleSearch={handleSearch} />
      <UserList userList={userList} />
    </>
  )
}

export default Home