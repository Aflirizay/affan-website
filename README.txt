AFFAN website, hosted on GitHub Pages

- index.html: the whole website, including the contact form

The contact form sends messages through Web3Forms (https://web3forms.com), which
emails them to the address the access key was created with. The access key in
index.html is designed to be public. To change the destination, create a new key
and replace WEB3FORMS_KEY in index.html.

server.js and package.json are the earlier Render/Resend email server. The form no
longer uses them.
