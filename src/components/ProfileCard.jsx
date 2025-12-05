import './styles/ProfileCard.css'

const ProfileCard = ({usuarios}) => {

    return (
        <>
            {usuarios.map(usuario => (
                <div id="profile-card" className='profile-card-container'>
                    <div className='profile-card-encabezado'>
                        <h3>User Profile</h3>
                        <div><img src='../assets/dots.png' /></div>
                    </div>
                    
                    <div className='profile-card-avatar-nombre'>
                        <img className='avatar-mask' width={80} src={usuario.avatar} />
                        <div>
                            <h3>{usuario.name}</h3>
                            <div>⭐️⭐️⭐️⭐️⭐️</div>
                        </div>
                    </div>
                    
                    <div className='profile-card-datos'>
                        <div>
                            <div>📧</div>
                            <div>{usuario.email}</div>
                        </div>
                        <div>
                            <div>💻</div>
                            <div>{usuario.role}</div>
                        </div>
                    </div>
                    
                    <div className='profile-card-botones'>
                        <button className='boton-follow'>follow</button>
                        <button className='boton-message'>message</button>
                    </div>
                </div>
            ))}
        </>
    )
}

export default ProfileCard