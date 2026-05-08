const reactElement = {
    type : 'a',
    props : {
        href : 'https://www.google.com',
        children : 'Google Click Here',
        target: '_blank'
    }
}

const mainContainer = document.querySelector('#root');

customRender(reactElement, mainContainer);

function customRender(reactElement, container) {
    const { type, props } = reactElement;
    const domElement = document.createElement(type);

    for (const prop in props) {
        if (prop === 'children') {
            const childNodes = Array.isArray(props[prop]) ? props[prop] : [props[prop]];
            childNodes.forEach(child => {
                if (typeof child === 'string') {
                    domElement.appendChild(document.createTextNode(child));
                } else {
                    customRender(child, domElement);
                }
            });
        } else {
            domElement.setAttribute(prop, props[prop]);
        }
    }

    container.appendChild(domElement);
}