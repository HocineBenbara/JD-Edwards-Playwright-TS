# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accounting.spec.ts >> TC048 – Filter the customer ledger by customer
- Location: tests\accounting.spec.ts:74:1

# Error details

```
Error: Every loaded row has Customer Number = 70

Every loaded row has Customer Number = 70

expect(received).toEqual(expected) // deep equality

- Expected  - 0
+ Received  + 1

  Array [
    "70",
+   "",
  ]

Call Log:
- Timeout 35000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - log [ref=f1e2]: page loading complete
  - alert
  - generic [ref=f1e4]:
    - generic [ref=f1e5]:
      - generic [ref=f1e6]:
        - img "ORACLE ®" [ref=f1e7] [cursor=pointer]
        - text: JD Edwards
      - generic [ref=f1e9]:
        - generic [ref=f1e10]:
          - textbox "EnterpriseOne Search Input Field. Type in filter and then use down or up arrow to navigate the search options and then use Enter key to start the search with the search option. Use ESC key to navigate back to EnterpriseOne Search Input Field." [ref=f1e11]:
            - /placeholder: Search
          - button "Search (My Searches)" [ref=f1e12]
        - generic "User Menu Capital System. Use DOWN key to open role selection popup form. Then Use TAB key to move to the next component." [ref=f1e13] [cursor=pointer]:
          - generic [ref=f1e14]: Capital System
          - generic [ref=f1e15]: "[JDV920]"
    - generic:
      - menu [ref=f1e18]:
        - menuitem "Home" [ref=f1e19] [cursor=pointer]
        - menuitem "IFrame support is required to display this page." [ref=f1e20] [cursor=pointer]:
          - generic:
            - iframe: IFrame support is required to display this page.
        - menuitem "Open Applications" [ref=f1e22] [cursor=pointer]
        - menuitem "Recent Reports" [ref=f1e24] [cursor=pointer]
        - menuitem "IFrame support is required to display this page." [ref=f1e26] [cursor=pointer]:
          - generic:
            - iframe: IFrame support is required to display this page.
        - menuitem "Watchlists" [ref=f1e28] [cursor=pointer]
        - menuitem "Notification List has 0 unread notifications." [ref=f1e30] [cursor=pointer]
      - generic:
        - table:
          - rowgroup:
            - row:
              - cell:
                - table:
                  - rowgroup:
                    - row:
                      - cell
                      - cell
                      - cell
                      - cell
  - table [ref=f1e33]:
    - rowgroup [ref=f1e34]:
      - row [ref=f1e35]:
        - cell "IFrame support is required to display this page." [ref=f1e36]:
          - generic:
            - iframe: IFrame support is required to display this page.
          - table [ref=f1e37]:
            - rowgroup [ref=f1e38]:
              - row [ref=f1e39]:
                - cell [ref=f1e40]
                - cell [ref=f1e41]
                - menu "View Breadcrumbs History" [ref=f1e42]
                - cell [ref=f1e43]:
                  - generic [ref=f1e44]:
                    - table:
                      - rowgroup:
                        - row
                - cell [ref=f1e45]
  - generic [ref=f1e46]:
    - iframe [active] [ref=f1e50]:
      - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
      - generic [active] [ref=f11e1]:
        - generic [ref=f11e2]:
          - generic [ref=f11e3]:
            - table [ref=f11e5]:
              - rowgroup [ref=f11e6]:
                - row [ref=f11e7]:
                  - cell "Loading..." [ref=f11e8]
            - iframe [ref=f11e10]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e12]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e14]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e16]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e18]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e20]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e22]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e24]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e26]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e28]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e30]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e32]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e34]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e36]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e38]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e40]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e42]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e44]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e46]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e48]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e50]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e52]:
              - /baseURI: https://demo.steltix.com/jde/share/https_dummy.html
            - iframe [ref=f11e54]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e56]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e58]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e60]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e62]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e64]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e66]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e68]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e70]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e72]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e74]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e76]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e78]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e80]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50303&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=1&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f11e82]:
              - /baseURI: https://demo.steltix.com/jde/share/https_dummy.html
          - button [ref=f11e83]:
            - img "Select Pages" [ref=f11e84]
          - button "Collapse E1 Pages Bar" [ref=f11e85]
        - generic [ref=f11e87]:
          - heading "36 E1 Pages are available" [level=1]
          - link "More Pages" [ref=f11e88]
          - generic [ref=f11e90] [cursor=pointer]:
            - generic [ref=f11e91]:
              - text: AR Credit
              - superscript [ref=f11e92]: •
            - generic [ref=f11e93]:
              - text: AP Manager GD
              - superscript [ref=f11e94]: •
            - generic [ref=f11e95]: Accounts Receivable Manager
            - generic [ref=f11e96]:
              - text: Springboard Custom Image Demo
              - superscript [ref=f11e97]: •
            - generic [ref=f11e98]: AP My Team
            - generic [ref=f11e99]:
              - text: JDE E1 Details
              - superscript [ref=f11e100]: •
            - generic [ref=f11e101]:
              - text: Widgets
              - superscript [ref=f11e102]: •
            - generic [ref=f11e103]: AP Suppliers
            - generic [ref=f11e104]: AR Credit
            - generic [ref=f11e105]:
              - text: Chandan P
              - superscript [ref=f11e106]: •
            - generic [ref=f11e107]: MC0001_Work orders
            - generic [ref=f11e108]:
              - text: WIDP
              - superscript [ref=f11e109]: •
            - generic [ref=f11e110]:
              - text: AR Receipts
              - superscript [ref=f11e111]: •
            - generic [ref=f11e112]: Accounts Payable Manager
            - generic [ref=f11e113]: AR Collections
            - generic [ref=f11e114]:
              - text: Accounts Receivable Manager
              - superscript [ref=f11e115]: •
            - generic [ref=f11e116]:
              - text: PO Cafe One
              - superscript [ref=f11e117]: •
            - generic [ref=f11e118]:
              - text: new name
              - superscript [ref=f11e119]: •
            - generic [ref=f11e120]:
              - text: Sales order
              - superscript [ref=f11e121]: •
            - generic [ref=f11e122]:
              - text: AK
              - superscript [ref=f11e123]: •
            - generic [ref=f11e124]: Plant Manager
            - generic [ref=f11e125]: Order Created
            - generic [ref=f11e126]: EA Production Orders
            - generic [ref=f11e127]:
              - text: TestPane
              - superscript [ref=f11e128]: •
            - generic [ref=f11e129]:
              - text: AI pane
              - superscript [ref=f11e130]: •
            - generic [ref=f11e131]:
              - text: Testt
              - superscript [ref=f11e132]: •
            - generic [ref=f11e133]:
              - text: General Accounting
              - superscript [ref=f11e134]: •
            - generic [ref=f11e135]:
              - text: rauf badge
              - superscript [ref=f11e136]: •
            - generic [ref=f11e137]:
              - text: Order Mangement
              - superscript [ref=f11e138]: •
            - generic [ref=f11e139]:
              - text: FNI page
              - superscript [ref=f11e140]: •
            - generic [ref=f11e141]:
              - text: How tro make a page and test
              - superscript [ref=f11e142]: •
            - generic [ref=f11e143]:
              - text: Z_AGRO_CP_01
              - superscript [ref=f11e144]: •
            - generic [ref=f11e145]:
              - text: Z_AGRO_UX_01
              - superscript [ref=f11e146]: •
            - generic [ref=f11e147]:
              - text: a1
              - superscript [ref=f11e148]: •
            - generic [ref=f11e149]:
              - text: COCKPIT APPRO
              - superscript [ref=f11e150]: •
            - generic [ref=f11e151]:
              - text: Pedidos de Compra P4310
              - superscript [ref=f11e152]: •
          - link "More Pages" [ref=f11e153]:
            - generic [ref=f11e154] [cursor=pointer]
    - generic [ref=f1e51]:
      - heading "Carousel" [level=2]
      - button "Hide Carousel" [ref=f1e52] [cursor=pointer]
      - generic [ref=f1e53]:
        - generic [ref=f1e54]:
          - generic [ref=f1e55] [cursor=pointer]:
            - button "Open Applications Hide" [ref=f1e57]
            - heading "Open Applications" [level=3] [ref=f1e58]
          - generic [ref=f1e60]:
            - link "Home" [ref=f1e61] [cursor=pointer]:
              - table [ref=f1e62]:
                - rowgroup [ref=f1e63]:
                  - row [ref=f1e64]:
                    - cell [ref=f1e65]
                    - cell "Home" [ref=f1e66]
            - link "Work with Customer Ledger Inquiry" [ref=f1e67] [cursor=pointer]:
              - table [ref=f1e68]:
                - rowgroup [ref=f1e69]:
                  - row [ref=f1e70]:
                    - cell [ref=f1e71]
                    - cell "Work with Customer Ledger Inquiry" [ref=f1e72]
        - generic [ref=f1e73]:
          - generic [ref=f1e74] [cursor=pointer]:
            - button "Recent Reports Hide" [ref=f1e76]
            - heading [level=3] [ref=f1e77]:
              - text: Recent Reports
              - button "Recent Reports Refresh" [ref=f1e78]
          - generic [ref=f1e79]:
            - generic [ref=f1e80]:
              - link "View Job Status" [ref=f1e81] [cursor=pointer]:
                - table [ref=f1e82]:
                  - rowgroup [ref=f1e83]:
                    - row [ref=f1e84]:
                      - cell [ref=f1e85]
                      - cell "View Job Status" [ref=f1e86]
              - link "Account Balance w/o Account Master (12/17/2026 21:10:00)" [ref=f1e87] [cursor=pointer]:
                - table [ref=f1e88]:
                  - rowgroup [ref=f1e89]:
                    - row [ref=f1e90]:
                      - cell [ref=f1e91]
                      - cell "Account Balance w/o Account Master (12/17/2026 21:10:00)" [ref=f1e92]
              - 'link "Asset Report Writer: Master List (12/17/2026 21:00:12)" [ref=f1e93] [cursor=pointer]':
                - table [ref=f1e94]:
                  - rowgroup [ref=f1e95]:
                    - row [ref=f1e96]:
                      - cell [ref=f1e97]
                      - 'cell "Asset Report Writer: Master List (12/17/2026 21:00:12)" [ref=f1e98]'
              - link "Purchase Order Print (12/17/2026 19:05:32)" [ref=f1e99] [cursor=pointer]:
                - table [ref=f1e100]:
                  - rowgroup [ref=f1e101]:
                    - row [ref=f1e102]:
                      - cell [ref=f1e103]
                      - cell "Purchase Order Print (12/17/2026 19:05:32)" [ref=f1e104]
              - link "Purchase Order Print (12/17/2026 19:05:11)" [ref=f1e105] [cursor=pointer]:
                - table [ref=f1e106]:
                  - rowgroup [ref=f1e107]:
                    - row [ref=f1e108]:
                      - cell [ref=f1e109]
                      - cell "Purchase Order Print (12/17/2026 19:05:11)" [ref=f1e110]
              - link "A/P Auto Payment Register (12/17/2026 18:04:01)" [ref=f1e111] [cursor=pointer]:
                - table [ref=f1e112]:
                  - rowgroup [ref=f1e113]:
                    - row [ref=f1e114]:
                      - cell [ref=f1e115]
                      - cell "A/P Auto Payment Register (12/17/2026 18:04:01)" [ref=f1e116]
              - link "A/P Auto Payments - Update Driver (12/17/2026 18:04:00)" [ref=f1e117] [cursor=pointer]:
                - table [ref=f1e118]:
                  - rowgroup [ref=f1e119]:
                    - row [ref=f1e120]:
                      - cell [ref=f1e121]
                      - cell "A/P Auto Payments - Update Driver (12/17/2026 18:04:00)" [ref=f1e122]
              - link "Print Automatic Payments - Standard Format (12/17/2026 18:01:40)" [ref=f1e123] [cursor=pointer]:
                - table [ref=f1e124]:
                  - rowgroup [ref=f1e125]:
                    - row [ref=f1e126]:
                      - cell [ref=f1e127]
                      - cell "Print Automatic Payments - Standard Format (12/17/2026..." [ref=f1e128]
              - link "A/P Auto Payments - Print Driver (12/17/2026 18:01:39)" [ref=f1e129] [cursor=pointer]:
                - table [ref=f1e130]:
                  - rowgroup [ref=f1e131]:
                    - row [ref=f1e132]:
                      - cell [ref=f1e133]
                      - cell "A/P Auto Payments - Print Driver (12/17/2026 18:01:39)" [ref=f1e134]
              - link "Purchase Order Print (12/17/2026 17:53:01)" [ref=f1e135] [cursor=pointer]:
                - table [ref=f1e136]:
                  - rowgroup [ref=f1e137]:
                    - row [ref=f1e138]:
                      - cell [ref=f1e139]
                      - cell "Purchase Order Print (12/17/2026 17:53:01)" [ref=f1e140]
              - link "Print Automatic Payments - Standard Format (12/17/2026 17:42:53)" [ref=f1e141] [cursor=pointer]:
                - table [ref=f1e142]:
                  - rowgroup [ref=f1e143]:
                    - row [ref=f1e144]:
                      - cell [ref=f1e145]
                      - cell "Print Automatic Payments - Standard Format (12/17/2026..." [ref=f1e146]
              - link "A/P Auto Payments - Print Driver (12/17/2026 17:42:52)" [ref=f1e147] [cursor=pointer]:
                - table [ref=f1e148]:
                  - rowgroup [ref=f1e149]:
                    - row [ref=f1e150]:
                      - cell [ref=f1e151]
                      - cell "A/P Auto Payments - Print Driver (12/17/2026 17:42:52)" [ref=f1e152]
              - link "Print Automatic Payments - Standard Format (12/17/2026 17:41:13)" [ref=f1e153] [cursor=pointer]:
                - table [ref=f1e154]:
                  - rowgroup [ref=f1e155]:
                    - row [ref=f1e156]:
                      - cell [ref=f1e157]
                      - cell "Print Automatic Payments - Standard Format (12/17/2026..." [ref=f1e158]
              - link "A/P Auto Payments - Print Driver (12/17/2026 17:41:12)" [ref=f1e159] [cursor=pointer]:
                - table [ref=f1e160]:
                  - rowgroup [ref=f1e161]:
                    - row [ref=f1e162]:
                      - cell [ref=f1e163]
                      - cell "A/P Auto Payments - Print Driver (12/17/2026 17:41:12)" [ref=f1e164]
              - link "Create Payment Control Groups (12/17/2026 17:36:19)" [ref=f1e165] [cursor=pointer]:
                - table [ref=f1e166]:
                  - rowgroup [ref=f1e167]:
                    - row [ref=f1e168]:
                      - cell [ref=f1e169]
                      - cell "Create Payment Control Groups (12/17/2026 17:36:19)" [ref=f1e170]
              - link "Print Automatic Payments - Standard Format (12/17/2026 17:25:11)" [ref=f1e171] [cursor=pointer]:
                - table [ref=f1e172]:
                  - rowgroup [ref=f1e173]:
                    - row [ref=f1e174]:
                      - cell [ref=f1e175]
                      - cell "Print Automatic Payments - Standard Format (12/17/2026..." [ref=f1e176]
              - link "A/P Auto Payments - Print Driver (12/17/2026 17:25:11)" [ref=f1e177] [cursor=pointer]:
                - table [ref=f1e178]:
                  - rowgroup [ref=f1e179]:
                    - row [ref=f1e180]:
                      - cell [ref=f1e181]
                      - cell "A/P Auto Payments - Print Driver (12/17/2026 17:25:11)" [ref=f1e182]
              - link "Create Payment Control Groups (12/17/2026 17:24:00)" [ref=f1e183] [cursor=pointer]:
                - table [ref=f1e184]:
                  - rowgroup [ref=f1e185]:
                    - row [ref=f1e186]:
                      - cell [ref=f1e187]
                      - cell "Create Payment Control Groups (12/17/2026 17:24:00)" [ref=f1e188]
              - link "Create Payment Control Groups (12/17/2026 17:18:05)" [ref=f1e189] [cursor=pointer]:
                - table [ref=f1e190]:
                  - rowgroup [ref=f1e191]:
                    - row [ref=f1e192]:
                      - cell [ref=f1e193]
                      - cell "Create Payment Control Groups (12/17/2026 17:18:05)" [ref=f1e194]
              - link "General Ledger Post (12/17/2026 17:14:07)" [ref=f1e195] [cursor=pointer]:
                - table [ref=f1e196]:
                  - rowgroup [ref=f1e197]:
                    - row [ref=f1e198]:
                      - cell [ref=f1e199]
                      - cell "General Ledger Post (12/17/2026 17:14:07)" [ref=f1e200]
              - link "Print Pick Slips (12/17/2026 16:56:23)" [ref=f1e201] [cursor=pointer]:
                - table [ref=f1e202]:
                  - rowgroup [ref=f1e203]:
                    - row [ref=f1e204]:
                      - cell [ref=f1e205]
                      - cell "Print Pick Slips (12/17/2026 16:56:23)" [ref=f1e206]
            - generic [ref=f1e207] [cursor=pointer]
        - generic [ref=f1e208]:
          - generic [ref=f1e209] [cursor=pointer]:
            - button "Favorites Hide" [ref=f1e211]
            - heading "Favorites" [level=3] [ref=f1e212]
          - generic [ref=f1e214]:
            - link "Manage Favorites" [ref=f1e215] [cursor=pointer]:
              - table [ref=f1e216]:
                - rowgroup [ref=f1e217]:
                  - row [ref=f1e218]:
                    - cell [ref=f1e219]
                    - cell "Manage Favorites" [ref=f1e220]
            - link "New Folder 1Folder" [ref=f1e221] [cursor=pointer]:
              - table [ref=f1e222]:
                - rowgroup [ref=f1e223]:
                  - row [ref=f1e224]:
                    - cell [ref=f1e225]
                    - cell "New Folder 1" [ref=f1e226]
            - link "New Folder 2Folder" [ref=f1e227] [cursor=pointer]:
              - table [ref=f1e228]:
                - rowgroup [ref=f1e229]:
                  - row [ref=f1e230]:
                    - cell [ref=f1e231]
                    - cell "New Folder 2" [ref=f1e232]
            - link "New Folder 3Folder" [ref=f1e233] [cursor=pointer]:
              - table [ref=f1e234]:
                - rowgroup [ref=f1e235]:
                  - row [ref=f1e236]:
                    - cell [ref=f1e237]
                    - cell "New Folder 3" [ref=f1e238]
            - link "Address Book Revisions" [ref=f1e239] [cursor=pointer]:
              - table [ref=f1e240]:
                - rowgroup [ref=f1e241]:
                  - row [ref=f1e242]:
                    - cell [ref=f1e243]
                    - cell "Address Book Revisions" [ref=f1e244]
  - status
  - generic [ref=f1e246]:
    - button "OGL Widget. To move around, please hold and drag" [ref=f1e247]
    - iframe [ref=f1e248]:
      - /baseURI: https://guidedlearning.oracle.com/
      - generic:
        - link "Help Center" [ref=f16e1] [cursor=pointer]:
          - /url: javascript:void(0);
        - button "Move" [ref=f16e4] [cursor=pointer]
```

# Test source

```ts
  1   | import { expect, test, type Locator } from '@playwright/test';
  2   | import { E1 } from './EnterpriseOne';
  3   | import { S } from './selectors';
  4   | 
  5   | /**
  6   |  * Page object for the EnterpriseOne "Work With …" find/browse forms.
  7   |  * Every form runs in the #e1menuAppIframe frame and shares the same layout:
  8   |  * header filters, a QBE (query by example) row above the grid, and grid rows.
  9   |  */
  10  | export class Inquiry {
  11  |   constructor(readonly e1: E1) {}
  12  |   get frame() { return this.e1.app; }
  13  |   /** Grid data rows (the QBE row and the headers have no selection cell). */
  14  |   get rows() { return this.frame.locator('tr:has(> td.JSSelectGrid)'); }
  15  |   get find() { return this.frame.locator(S.toolbar.find); }
  16  |   /** QBE inputs: one per visible column, titled with the column name. */
  17  |   get fields() { return this.frame.locator('input[name^="qbe"]'); }
  18  |   get noRecords() { return this.frame.getByText('No records found.', { exact: true }).first(); }
  19  | 
  20  |   async capture(name: string) {
  21  |     await test.info().attach(name, { body: await this.e1.page.screenshot(), contentType: 'image/png' });
  22  |   }
  23  | 
  24  |   /** Opens an application with Fast Path and waits for its form and Find button. */
  25  |   async open(code: string, heading: string) {
  26  |     await this.e1.openApp(code);
  27  |     await expect(this.frame.locator('body')).toContainText(code + '_W', { timeout: 60000 });
  28  |     await expect(this.frame.getByText(heading, { exact: true }).first()).toBeVisible();
  29  |     await expect(this.find).toBeVisible();
  30  |   }
  31  | 
  32  |   /** Runs Find and waits for at least one grid row. */
  33  |   async search() {
  34  |     await this.find.click();
  35  |     await expect(this.rows.first(), 'Rows in the grid').toBeVisible({ timeout: 35000 });
  36  |   }
  37  | 
  38  |   /** Column titles in grid order, read from the QBE row. */
  39  |   async titles() {
  40  |     return this.fields.evaluateAll(list => list.map(el => el.getAttribute('title')));
  41  |   }
  42  | 
  43  |   /** Grid cell of a row for a column title. Cells are offset by 2 (selection columns). */
  44  |   async cell(row: Locator, column: string) {
  45  |     const index = (await this.titles()).indexOf(column);
  46  |     expect(index, 'Column ' + column).toBeGreaterThanOrEqual(0);
  47  |     return row.locator('td').nth(index + 2);
  48  |   }
  49  | 
  50  |   /** Trimmed text of one column for every loaded row. */
  51  |   async column(column: string) {
  52  |     const index = (await this.titles()).indexOf(column);
  53  |     expect(index, 'Column ' + column).toBeGreaterThanOrEqual(0);
  54  |     return this.rows.evaluateAll((rows, i) =>
  55  |       rows.map(r => ((r.querySelectorAll('td')[i] as HTMLElement | undefined)?.innerText ?? '').trim()), index + 2);
  56  |   }
  57  | 
  58  |   /** QBE input of a column. */
  59  |   qbe(column: string) {
  60  |     return this.fields.and(this.frame.getByTitle(column, { exact: true }));
  61  |   }
  62  | 
  63  |   /** Fills a QBE filter and runs Find. */
  64  |   async filter(column: string, value: string) {
  65  |     await this.qbe(column).fill(value);
  66  |     await this.find.click();
  67  |   }
  68  | 
  69  |   /** Header filter by its stable control id (e.g. C0_113 for Supplier on P4310). */
  70  |   async header(id: string, title: string, value: string) {
  71  |     const field = this.frame.locator('#' + id);
  72  |     await expect(field).toHaveAttribute('title', title);
  73  |     await field.fill(value);
  74  |     await this.find.click();
  75  |   }
  76  | 
  77  |   /**
  78  |    * Waits until every loaded row holds the expected value in a column.
  79  |    * Polling matters: right after Find the grid still shows the previous rows.
  80  |    */
  81  |   async expectOnly(column: string, value: string) {
  82  |     await expect.poll(async () => [...new Set(await this.column(column))], {
  83  |       message: 'Every loaded row has ' + column + ' = ' + value, timeout: 35000,
> 84  |     }).toEqual([value]);
      |        ^ Error: Every loaded row has Customer Number = 70
  85  |   }
  86  | 
  87  |   /**
  88  |    * The form answers a search with no data. Most forms show "No records found."
  89  |    * and an empty grid; P0411 shows "Records 1 - 1" with one blank row instead.
  90  |    */
  91  |   async expectNoRecords() {
  92  |     const state = async () => {
  93  |       if (await this.noRecords.isVisible()) return (await this.rows.count()) === 0 ? 'message' : 'rows';
  94  |       const keys = await this.rows.evaluateAll(rows => rows.map(r => ((r.querySelectorAll('td')[2] as HTMLElement | undefined)?.innerText ?? '').trim()));
  95  |       return keys.length === 1 && keys[0] === '' ? 'blank row' : 'rows';
  96  |     };
  97  |     await expect.poll(state, { message: 'Empty search result', timeout: 35000 }).not.toBe('rows');
  98  |     test.info().annotations.push({ type: 'observed', description: 'No data • ' + await state() });
  99  |   }
  100 | 
  101 |   /**
  102 |    * EnterpriseOne only renders the grid cells of on-screen columns. Widening the
  103 |    * viewport before Find renders far columns too (e.g. Supplier Number on P0411).
  104 |    * The fixture restores the normal size after the test.
  105 |    */
  106 |   async wide() {
  107 |     await this.e1.page.setViewportSize({ width: 5200, height: 1000 });
  108 |   }
  109 | 
  110 |   /** Selects the first grid row and opens it with Select (read-only review). */
  111 |   async selectFirst() {
  112 |     await this.rows.first().locator('td').nth(2).click();
  113 |     await this.frame.locator(S.toolbar.select).click();
  114 |   }
  115 | 
  116 |   /** Leaves a revision form with Cancel so that nothing is ever saved. */
  117 |   async cancel(backTo: string) {
  118 |     await this.frame.locator('#hc_Cancel').click();
  119 |     await expect(this.frame.getByText(backTo, { exact: true }).first()).toBeVisible({ timeout: 30000 });
  120 |   }
  121 | 
  122 |   /**
  123 |    * Closes the forms opened by a test so the next test starts from a clean shell.
  124 |    * Only Cancel and Close are used: they never save data.
  125 |    */
  126 |   async closeAll() {
  127 |     for (let i = 0; i < 6; i++) {
  128 |       const cancel = this.frame.locator('#hc_Cancel');
  129 |       const close = this.frame.locator('#hc_Close');
  130 |       const button = (await cancel.isVisible().catch(() => false)) ? cancel
  131 |         : (await close.isVisible().catch(() => false)) ? close : null;
  132 |       if (!button) return;
  133 |       await button.click({ timeout: 5000 }).catch(() => undefined);
  134 |       await this.e1.page.waitForLoadState('domcontentloaded').catch(() => undefined);
  135 |       await expect(button).toBeHidden({ timeout: 8000 }).catch(() => undefined);
  136 |     }
  137 |   }
  138 | 
  139 |   /** Filters on the first row's Address Number and checks that only that record remains. */
  140 |   async filterAddress() {
  141 |     const number = this.rows.first().locator('td').nth(2);
  142 |     const value = (await number.innerText()).trim();
  143 |     expect(value).toMatch(/^\d+$/);
  144 |     await expect(this.rows.nth(1)).toBeVisible();
  145 |     await this.filter('Address Number', value);
  146 |     // P03013 lists one row per company: every remaining row must carry the number.
  147 |     await this.expectOnly('Address Number', value);
  148 |     return value;
  149 |   }
  150 | }
  151 | 
  152 | /** Parses an EnterpriseOne amount such as "5,000.00-" or "(20.00)". Blank means zero. */
  153 | export function amount(text: string) {
  154 |   const clean = text.replace(/[,\s]/g, '');
  155 |   if (!clean) return 0;
  156 |   const negative = clean.endsWith('-') || /^\(.*\)$/.test(clean) || clean.startsWith('-');
  157 |   const value = Number(clean.replace(/[()\-]/g, ''));
  158 |   if (Number.isNaN(value)) throw Error('Montant illisible : ' + text);
  159 |   return negative ? -value : value;
  160 | }
  161 | 
```