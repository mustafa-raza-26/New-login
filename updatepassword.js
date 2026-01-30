let newPassword = document.getElementById('newPass');
let newBtn = document.getElementById('newpassBtn');

if (newBtn) {
    newBtn.addEventListener('click', async () => {
        const { data, error } = await client.auth.updateUser({
        password: newPassword.value
        })
        if (error) {
            console.log('error', error.message);
        }else{
            console.log('data', data);    
        }
    })
}