import { Header } from './components/Header/header'
import { Search } from './components/Search/search'
import { UserInfo } from './components/Users/user-info-tab'
import { UserCreate } from './components/Users/user-create'
import { useState } from 'react'

import { Component } from 'react'


export class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      data: [
        { name: 'Alex C.', salary: 800, increase: false, rise: false, id: 1 },
        { name: 'Jonh D.', salary: 1200, increase: false, rise: false, id: 2 },
        { name: 'Vaite K.', salary: 700, increase: false, rise: false, id: 3 },
        { name: 'Kate H.', salary: 1000, increase: false, rise: false, id: 4 },
        { name: 'Natwee J.', salary: 3000, increase: false, rise: true, id: 5 }
      ],
      term: '',
      filter:'all'
    }
    this.maxUId = 6
  }

  onDelete = (id) => {
    this.setState(({ data }) => {
      // const index = data.findIndex(item => item.id === id)
      // const before = data.slice(0, index);
      // const after = data.slice(index+ 1);
      // const newArr = [...before, ...after];
      return { data: data.filter(item => item.id !== id) }

    })
  }
  onAdd = (name, salary) => {
    if (name.trim() && salary.trim()) {
      const idUser = this.maxUId
      this.setState(({ data }) => {
        return { data: [...data, { name: name, salary: salary, increase: false, rise: false, id: idUser }] }
      })
      this.maxUId++
    } else {
      alert('enter some ')
    }

  }
  onSearch = (data, term) => {
    if (!term.length) {
      return data
    }

    return data.filter(item => {
      return item.name.indexOf(term) > -1
    })
  }
  onSearchEnter = (e) => {
    const parametr = e.target.value.trim()
    this.setState(({ term }) => {
      return { term: parametr }

    })
  }

  onProp = (id, prop) => {
    this.setState(({ data }) => ({
      data: data.map(item => item.id === id ? { ...item, [prop]: !item[prop] } : item)
    }))
  }
 onActive =(data, filter) => {
  const currentFilter = filter;
    switch(currentFilter) {
      case 'all':
        return data
      case 'to-rise':
        return  data.filter(item => item.rise === true)
      case 'most-slary':
        return  data.filter(item => item.salary > 1000)

    }
 }

 onSwapFilter =(state) => {
  this.setState(({data}) => {
    return {filter: state}
  })
 }

render() {

  
  const { data, term, filter } = this.state
  let employees = this.state.data.length
  let increased = this.state.data.filter(item => item.increase).length
  const onFilterDate = this.onSearch(data, term)
  const postData = this.onActive(onFilterDate, filter)
  
  return (
    <>
     <div className="container py-4">
          <Header employees={employees} increased={increased} />
          <Search onSearchEnter={this.onSearchEnter} onSwapFilter={this.onSwapFilter} filter={filter} />
          <UserInfo data={postData} onDelete={this.onDelete} onProp={this.onProp} />
          <UserCreate onAdd={this.onAdd} />
        </div>
    </>
  )
}
}

export default App
