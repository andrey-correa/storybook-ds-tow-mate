import{R as p,j as m}from"./iframe-mln58Xar.js";import"./preload-helper-PPVm8Dsz.js";const s=p.forwardRef(({kind:n="primary",fullWidth:t=!1,className:i="",children:d,...c},l)=>{const u=["tm-Button",n?`tm-Button--${n}`:"",t?"tm-Button--fullWidth":"",i].filter(Boolean).join(" ");return m.jsx("button",{ref:l,className:u,...c,children:d})});s.displayName="Button";s.__docgenInfo={description:"",methods:[],displayName:"Button",props:{kind:{required:!1,tsType:{name:"union",raw:"'primary' | 'secondary' | 'danger'",elements:[{name:"literal",value:"'primary'"},{name:"literal",value:"'secondary'"},{name:"literal",value:"'danger'"}]},description:"",defaultValue:{value:"'primary'",computed:!1}},fullWidth:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{defaultValue:{value:"''",computed:!1},required:!1}}};const f={title:"Components/Button",component:s,parameters:{docs:{description:{component:`
O **Button** é o principal elemento de ação do Design System.

### Descrição
Dispara interações primárias ou secundárias e é construído com **tokens do Supernova**, garantindo consistência de cores, tipografia e espaçamentos.

### Propriedades (props)
| Propriedade | Tipo | Padrão | Descrição |
|-------------|------|-------|----------|
| **kind** | 'primary' \\| 'secondary' \\| 'danger' | 'primary' | Define a hierarquia/estilo visual do botão. |
| **fullWidth** | boolean | false | Faz o botão ocupar 100% da largura do contêiner. |
| **disabled** | boolean | false | Desativa o botão e remove a interação. |
| *(demais props)* | React.ButtonHTMLAttributes<HTMLButtonElement> | – | Permite todos os atributos nativos de <button>. |

### Acessibilidade
- Usa o elemento nativo \`<button>\`, garantindo suporte a teclado e leitores de tela.
- Foco visível com outline contrastante (\`:focus-visible\`).
- Contraste de cores segue as recomendações WCAG 2.1 AA.

### Casos de uso
- Envio de formulários.
- Ações primárias em páginas ou modais.
- Botões de confirmação ou exclusão.

### Boas práticas
- Mantenha **uma única ação primária** por tela.
- Use \`secondary\` para ações de suporte.
- Forneça rótulos curtos e objetivos.
        `}}},argTypes:{kind:{options:["primary","secondary","danger"],control:{type:"inline-radio"},description:"Define a hierarquia/estilo visual do botão."},fullWidth:{control:"boolean",description:"Faz o botão ocupar 100% da largura do contêiner."},disabled:{control:"boolean",description:"Desativa o botão e remove a interação."},onClick:{action:"clicked"}}},e={args:{children:"Primary",kind:"primary"}},a={args:{children:"Secondary",kind:"secondary"}},r={args:{children:"Danger",kind:"danger"}},o={args:{children:"Disabled",disabled:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Primary',
    kind: 'primary'
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Secondary',
    kind: 'secondary'
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Danger',
    kind: 'danger'
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Disabled',
    disabled: true
  }
}`,...o.parameters?.docs?.source}}};const b=["Primary","Secondary","Danger","Disabled"];export{r as Danger,o as Disabled,e as Primary,a as Secondary,b as __namedExportsOrder,f as default};
