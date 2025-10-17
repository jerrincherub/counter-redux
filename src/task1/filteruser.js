import React, { useState } from 'react'
function Filter() {
    const user = [
        { id: 1, name: "Ann Maria" },
        { id: 2, name: "Joshua Paul" },
        { id: 3, name: "Aden Jacob" },
        { id: 4, name: "Shreya Deepak" },
        { id: 5, name: "Goutham Raju" },
        { id: 6, name: "Biju Raj" },
        { id: 7, name: 'Alice Johnson' },
        { id: 8, name: 'Charlie Brown' },
        { id: 9, name: 'David Wilson' },
        { id: 10, name: 'Eva Adams' }

    ]
    const [searchterm, setSearchTerm] = useState('')
    const filteredUser = user.filter(item =>
        item.name.toLowerCase().includes(searchterm.toLowerCase()))
    return (
        <div style={{ padding: '20px', maxWidth: '400px' }}>
            <h2>User Filter</h2>
            <input type='text'
                placeholder='Enter the search term'
                value={searchterm}
                onChange={e => setSearchTerm(e.target.value)}
                style={{ width: '50%', padding: '8px', marginBottom: '10px' }}
            />
            <ul style={{ listStyleType: "none", fontStyle: "Ariel",textAlign:"justify" }}>
                {filteredUser.length > 0 ? (
                    filteredUser.map(i => (
                        <li key={i.id}>{i.name}</li>
                    ))) :
                    (
                        <li>No users found</li>
                    )
                }
            </ul>

        </div>
    )






}
export default Filter;
