const supabaseUrl = 'https://qqgjdalywbvibvvgwvkf.supabase.co';
const supabaseKey = 'sb_publishable_9RlJxkVD9-n85tF-MOVxwg_gvtMxtRv';
const client = supabase.createClient(supabaseUrl,supabaseKey);  

let userName = document.getElementById('name');
let email = document.getElementById('email');
let password = document.getElementById('password');
let number = document.getElementById('number');
let form = document.getElementById('form');
let loginForm = document.getElementById('loginForm');
let logoutBtn = document.getElementById('LogoutBtn');
let displayName = document.getElementById('idName');
let resetPassword = document.getElementById('reset');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        try{
        const { data, errorAuth } = await client.auth.signUp({
        email: email.value,
        password: password.value,
        options: {
            data: {
                full_name: userName.value
            }}
        })
        if (errorAuth) {
            console.log('error', errorAuth.message);
        }else{
            console.log('data', data);
            
        }
 
        const { datarr, error } = await client
        .from('loginnew')
        .insert({
            name: userName.value,
            email: email.value,
            password: password.value,
            number: number.value
        })
        .select()
        console.log(datarr);
        console.log(error);
        
        alert('user create and data Save')
        }
        catch(error){
            console.log(error.message);
            
        }
        
        userName.value = ''
        email.value = ''
        password.value = ''
        number.value = ''
        
        alert('Your data is get')
        
        const { data2, error2 } = await client.auth.getSession()
        console.log(data2);
        console.log(error2);
        
        // window.location.href = 'https://mustafa-raza-26.github.io/login.html'
        window.location.href = '/login.html'
    })
}


let loginEmail = document.getElementById('emai');
let loginPassword = document.getElementById('passwor');

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const { data, error } = await client.auth.signInWithPassword({
            email: loginEmail.value,
            password: loginPassword.value,
             
        })
        if (error) {
            console.log('error',error.message);
            alert('error.message')
        }
        else{
            console.log(data);
            // window.location.href = 'https://mustafa-raza-26.github.io/dashboard.html'
            alert('You login')
            window.location.href = '/dashboard.html'
            
        }
        
        loginEmail.value = ''
        loginPassword.value = ''

        // window.location.href = 'https://mustafa-raza-26.github.io/dashboard.html'
        // window.location.href = '/dashboard.html'
    })
}


// if (window.location.pathname == 'https://mustafa-raza-26.github.io/dashboard.html') {
if (window.location.pathname == '/dashboard.html') {
    window.onload = async () => {
        const { data, error } = await client.auth.getSession()
        // console.log(data.session);
        if (!data.session) {
            // window.location.href = 'https://mustafa-raza-26.github.io/login.html'
            window.location.href = '/login.html'
        }
        
        let id = data.session.user.user_metadata.full_name

        displayName.innerText = ` Welcome ${id}`;   
        
        logoutBtn.addEventListener('click', async () => {
            const { error } = await client.auth.signOut()
            // window.location.href = 'https://mustafa-raza-26.github.io/login.html'
            window.location.href = '/login.html'
        })
    }
}


if (resetPassword) {
    resetPassword.addEventListener('click', async (e) => {
        e.preventDefault();
        
        const { data, error } = await client.auth.resetPasswordForEmail(loginEmail.value, {
        redirectTo: 'http://127.0.0.1:5500/updatePassword.html',
        })
        if (error) {
            console.log('error', error.message);
        }else{
            console.log('data', data); 
        }
    })
}
