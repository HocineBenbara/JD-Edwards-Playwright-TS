# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: items.spec.ts >> TC029 – Filter items by stocking type
- Location: tests\items.spec.ts:82:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 0
+ Received  + 3

  Set {
+   "M",
+   "N",
+   "P",
    "S",
  }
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
      - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
      - generic [active] [ref=f12e1]:
        - generic [ref=f12e2]:
          - generic [ref=f12e3]:
            - table [ref=f12e5]:
              - rowgroup [ref=f12e6]:
                - row [ref=f12e7]:
                  - cell "Loading..." [ref=f12e8]
            - iframe [ref=f12e11]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e13]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e15]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e17]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e19]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e21]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e23]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e25]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e27]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e29]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e31]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e33]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e35]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e37]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e39]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e41]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e43]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e45]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e47]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e49]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e51]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e53]:
              - /baseURI: https://demo.steltix.com/jde/share/https_dummy.html
              - table [ref=f216e2]:
                - rowgroup [ref=f216e3]:
                  - row [ref=f216e4]:
                    - cell [ref=f216e5]:
                      - table [ref=f216e7]:
                        - rowgroup [ref=f216e8]:
                          - row [ref=f216e9]:
                            - cell [ref=f216e10]:
                              - table [ref=f216e11]:
                                - rowgroup [ref=f216e12]:
                                  - row [ref=f216e13]:
                                    - cell
                                    - cell
                                    - cell
                                    - cell
                                    - cell
                                    - cell
                                    - cell
                                    - cell
                                    - cell
                                    - cell
                                    - cell [ref=f216e14]
                                    - cell "Create Order Type" [ref=f216e17]
                                    - cell [ref=f216e19]
                                    - cell [ref=f216e22]:
                                      - link "Popup Content" [ref=f216e24]
                                    - cell [ref=f216e25]
                                    - cell
                                    - cell
                                    - cell
                                    - cell [ref=f216e28]
                                    - cell [ref=f216e31]:
                                      - link "Minimize Content" [ref=f216e33]
                                    - cell [ref=f216e34]
                                    - cell
                          - row [ref=f216e37]:
                            - cell [ref=f216e38]:
                              - iframe [ref=f216e39]:
                                - /baseURI: https://demo.steltix.com/jde/CafeOneManagerService.mafService?containerId=1&stackId=undefined&cmd=2005&Action=2&e1UserActInfo=false&e1.mode=view&design=false&objectId=26ffcb5f-4c0a-4f97-884f-e2e79851cabc&product=undefined&e1.namespace=&RID=53cc154e2be124f4&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=CafeOneManagerService
            - iframe [ref=f12e55]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e57]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e59]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e61]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e63]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e65]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e67]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e69]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e71]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e73]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e75]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e77]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e79]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e81]:
              - /baseURI: https://demo.steltix.com/jde/E1Client.mafService?jdemafjascacheUID=50174&jdemafjasLauncher=PSFT_TE_V3_SW&jdemafjasUID=6&e1UserActInfo=true&e1.mode=view&jdemafjasComponent=JDE_HTMLCLIENT&e1.namespace=&RENDER_MAFLET=E1Menu&e1.state=maximized&e1.service=E1Client
            - iframe [ref=f12e83]:
              - /baseURI: https://demo.steltix.com/jde/share/https_dummy.html
          - button [ref=f12e84]:
            - img "Select Pages" [ref=f12e85]
          - button "Collapse E1 Pages Bar" [ref=f12e86]
        - generic [ref=f12e88]:
          - heading "36 E1 Pages are available" [level=1]
          - link "More Pages" [ref=f12e89]:
            - generic [ref=f12e90] [cursor=pointer]
          - generic [ref=f12e92] [cursor=pointer]:
            - generic [ref=f12e93]:
              - text: AR Credit
              - superscript [ref=f12e94]: •
            - generic [ref=f12e95]:
              - text: AP Manager GD
              - superscript [ref=f12e96]: •
            - generic [ref=f12e97]: Accounts Receivable Manager
            - generic [ref=f12e98]:
              - text: Springboard Custom Image Demo
              - superscript [ref=f12e99]: •
            - generic [ref=f12e100]: AP My Team
            - generic [ref=f12e101]:
              - text: JDE E1 Details
              - superscript [ref=f12e102]: •
            - generic [ref=f12e103]:
              - text: Widgets
              - superscript [ref=f12e104]: •
            - generic [ref=f12e105]: AP Suppliers
            - generic [ref=f12e106]: AR Credit
            - generic [ref=f12e107]:
              - text: Chandan P
              - superscript [ref=f12e108]: •
            - generic [ref=f12e109]: MC0001_Work orders
            - generic [ref=f12e110]:
              - text: WIDP
              - superscript [ref=f12e111]: •
            - generic [ref=f12e112]:
              - text: AR Receipts
              - superscript [ref=f12e113]: •
            - generic [ref=f12e114]: Accounts Payable Manager
            - generic [ref=f12e115]: AR Collections
            - generic [ref=f12e116]:
              - text: Accounts Receivable Manager
              - superscript [ref=f12e117]: •
            - generic [ref=f12e118]:
              - text: PO Cafe One
              - superscript [ref=f12e119]: •
            - generic [ref=f12e120]:
              - text: new name
              - superscript [ref=f12e121]: •
            - generic [ref=f12e122]:
              - text: Sales order
              - superscript [ref=f12e123]: •
            - generic [ref=f12e124]:
              - text: AK
              - superscript [ref=f12e125]: •
            - generic [ref=f12e126]: Plant Manager
            - generic [ref=f12e127]: Order Created
            - generic [ref=f12e128]: EA Production Orders
            - generic [ref=f12e129]:
              - text: TestPane
              - superscript [ref=f12e130]: •
            - generic [ref=f12e131]:
              - text: AI pane
              - superscript [ref=f12e132]: •
            - generic [ref=f12e133]:
              - text: Testt
              - superscript [ref=f12e134]: •
            - generic [ref=f12e135]:
              - text: General Accounting
              - superscript [ref=f12e136]: •
            - generic [ref=f12e137]:
              - text: rauf badge
              - superscript [ref=f12e138]: •
            - generic [ref=f12e139]:
              - text: Order Mangement
              - superscript [ref=f12e140]: •
            - generic [ref=f12e141]:
              - text: FNI page
              - superscript [ref=f12e142]: •
            - generic [ref=f12e143]:
              - text: How tro make a page and test
              - superscript [ref=f12e144]: •
            - generic [ref=f12e145]:
              - text: Z_AGRO_CP_01
              - superscript [ref=f12e146]: •
            - generic [ref=f12e147]:
              - text: Z_AGRO_UX_01
              - superscript [ref=f12e148]: •
            - generic [ref=f12e149]:
              - text: a1
              - superscript [ref=f12e150]: •
            - generic [ref=f12e151]:
              - text: COCKPIT APPRO
              - superscript [ref=f12e152]: •
            - generic [ref=f12e153]:
              - text: Pedidos de Compra P4310
              - superscript [ref=f12e154]: •
          - link "More Pages" [ref=f12e155]:
            - generic [ref=f12e156] [cursor=pointer]
    - generic [ref=f1e51]:
      - heading "Carousel" [level=2]
      - button "Hide Carousel" [ref=f1e52] [cursor=pointer]
      - generic [ref=f1e53]:
        - generic [ref=f1e54]:
          - generic [ref=f1e55] [cursor=pointer]:
            - button "Open Applications Hide" [ref=f1e57]
            - heading "Open Applications" [level=3] [ref=f1e58]
          - link "Home" [ref=f1e61] [cursor=pointer]:
            - table [ref=f1e62]:
              - rowgroup [ref=f1e63]:
                - row [ref=f1e64]:
                  - cell [ref=f1e65]
                  - cell "Home" [ref=f1e66]
        - generic [ref=f1e67]:
          - generic [ref=f1e68] [cursor=pointer]:
            - button "Recent Reports Hide" [ref=f1e70]
            - heading [level=3] [ref=f1e71]:
              - text: Recent Reports
              - button "Recent Reports Refresh" [ref=f1e72]
          - generic [ref=f1e73]:
            - generic [ref=f1e74]:
              - link "View Job Status" [ref=f1e75] [cursor=pointer]:
                - table [ref=f1e76]:
                  - rowgroup [ref=f1e77]:
                    - row [ref=f1e78]:
                      - cell [ref=f1e79]
                      - cell "View Job Status" [ref=f1e80]
              - link "Account Balance w/o Account Master (12/17/2026 21:10:00)" [ref=f1e81] [cursor=pointer]:
                - table [ref=f1e82]:
                  - rowgroup [ref=f1e83]:
                    - row [ref=f1e84]:
                      - cell [ref=f1e85]
                      - cell "Account Balance w/o Account Master (12/17/2026 21:10:00)" [ref=f1e86]
              - 'link "Asset Report Writer: Master List (12/17/2026 21:00:12)" [ref=f1e87] [cursor=pointer]':
                - table [ref=f1e88]:
                  - rowgroup [ref=f1e89]:
                    - row [ref=f1e90]:
                      - cell [ref=f1e91]
                      - 'cell "Asset Report Writer: Master List (12/17/2026 21:00:12)" [ref=f1e92]'
              - link "Purchase Order Print (12/17/2026 19:05:32)" [ref=f1e93] [cursor=pointer]:
                - table [ref=f1e94]:
                  - rowgroup [ref=f1e95]:
                    - row [ref=f1e96]:
                      - cell [ref=f1e97]
                      - cell "Purchase Order Print (12/17/2026 19:05:32)" [ref=f1e98]
              - link "Purchase Order Print (12/17/2026 19:05:11)" [ref=f1e99] [cursor=pointer]:
                - table [ref=f1e100]:
                  - rowgroup [ref=f1e101]:
                    - row [ref=f1e102]:
                      - cell [ref=f1e103]
                      - cell "Purchase Order Print (12/17/2026 19:05:11)" [ref=f1e104]
              - link "A/P Auto Payment Register (12/17/2026 18:04:01)" [ref=f1e105] [cursor=pointer]:
                - table [ref=f1e106]:
                  - rowgroup [ref=f1e107]:
                    - row [ref=f1e108]:
                      - cell [ref=f1e109]
                      - cell "A/P Auto Payment Register (12/17/2026 18:04:01)" [ref=f1e110]
              - link "A/P Auto Payments - Update Driver (12/17/2026 18:04:00)" [ref=f1e111] [cursor=pointer]:
                - table [ref=f1e112]:
                  - rowgroup [ref=f1e113]:
                    - row [ref=f1e114]:
                      - cell [ref=f1e115]
                      - cell "A/P Auto Payments - Update Driver (12/17/2026 18:04:00)" [ref=f1e116]
              - link "Print Automatic Payments - Standard Format (12/17/2026 18:01:40)" [ref=f1e117] [cursor=pointer]:
                - table [ref=f1e118]:
                  - rowgroup [ref=f1e119]:
                    - row [ref=f1e120]:
                      - cell [ref=f1e121]
                      - cell "Print Automatic Payments - Standard Format (12/17/2026..." [ref=f1e122]
              - link "A/P Auto Payments - Print Driver (12/17/2026 18:01:39)" [ref=f1e123] [cursor=pointer]:
                - table [ref=f1e124]:
                  - rowgroup [ref=f1e125]:
                    - row [ref=f1e126]:
                      - cell [ref=f1e127]
                      - cell "A/P Auto Payments - Print Driver (12/17/2026 18:01:39)" [ref=f1e128]
              - link "Purchase Order Print (12/17/2026 17:53:01)" [ref=f1e129] [cursor=pointer]:
                - table [ref=f1e130]:
                  - rowgroup [ref=f1e131]:
                    - row [ref=f1e132]:
                      - cell [ref=f1e133]
                      - cell "Purchase Order Print (12/17/2026 17:53:01)" [ref=f1e134]
              - link "Print Automatic Payments - Standard Format (12/17/2026 17:42:53)" [ref=f1e135] [cursor=pointer]:
                - table [ref=f1e136]:
                  - rowgroup [ref=f1e137]:
                    - row [ref=f1e138]:
                      - cell [ref=f1e139]
                      - cell "Print Automatic Payments - Standard Format (12/17/2026..." [ref=f1e140]
              - link "A/P Auto Payments - Print Driver (12/17/2026 17:42:52)" [ref=f1e141] [cursor=pointer]:
                - table [ref=f1e142]:
                  - rowgroup [ref=f1e143]:
                    - row [ref=f1e144]:
                      - cell [ref=f1e145]
                      - cell "A/P Auto Payments - Print Driver (12/17/2026 17:42:52)" [ref=f1e146]
              - link "Print Automatic Payments - Standard Format (12/17/2026 17:41:13)" [ref=f1e147] [cursor=pointer]:
                - table [ref=f1e148]:
                  - rowgroup [ref=f1e149]:
                    - row [ref=f1e150]:
                      - cell [ref=f1e151]
                      - cell "Print Automatic Payments - Standard Format (12/17/2026..." [ref=f1e152]
              - link "A/P Auto Payments - Print Driver (12/17/2026 17:41:12)" [ref=f1e153] [cursor=pointer]:
                - table [ref=f1e154]:
                  - rowgroup [ref=f1e155]:
                    - row [ref=f1e156]:
                      - cell [ref=f1e157]
                      - cell "A/P Auto Payments - Print Driver (12/17/2026 17:41:12)" [ref=f1e158]
              - link "Create Payment Control Groups (12/17/2026 17:36:19)" [ref=f1e159] [cursor=pointer]:
                - table [ref=f1e160]:
                  - rowgroup [ref=f1e161]:
                    - row [ref=f1e162]:
                      - cell [ref=f1e163]
                      - cell "Create Payment Control Groups (12/17/2026 17:36:19)" [ref=f1e164]
              - link "Print Automatic Payments - Standard Format (12/17/2026 17:25:11)" [ref=f1e165] [cursor=pointer]:
                - table [ref=f1e166]:
                  - rowgroup [ref=f1e167]:
                    - row [ref=f1e168]:
                      - cell [ref=f1e169]
                      - cell "Print Automatic Payments - Standard Format (12/17/2026..." [ref=f1e170]
              - link "A/P Auto Payments - Print Driver (12/17/2026 17:25:11)" [ref=f1e171] [cursor=pointer]:
                - table [ref=f1e172]:
                  - rowgroup [ref=f1e173]:
                    - row [ref=f1e174]:
                      - cell [ref=f1e175]
                      - cell "A/P Auto Payments - Print Driver (12/17/2026 17:25:11)" [ref=f1e176]
              - link "Create Payment Control Groups (12/17/2026 17:24:00)" [ref=f1e177] [cursor=pointer]:
                - table [ref=f1e178]:
                  - rowgroup [ref=f1e179]:
                    - row [ref=f1e180]:
                      - cell [ref=f1e181]
                      - cell "Create Payment Control Groups (12/17/2026 17:24:00)" [ref=f1e182]
              - link "Create Payment Control Groups (12/17/2026 17:18:05)" [ref=f1e183] [cursor=pointer]:
                - table [ref=f1e184]:
                  - rowgroup [ref=f1e185]:
                    - row [ref=f1e186]:
                      - cell [ref=f1e187]
                      - cell "Create Payment Control Groups (12/17/2026 17:18:05)" [ref=f1e188]
              - link "General Ledger Post (12/17/2026 17:14:07)" [ref=f1e189] [cursor=pointer]:
                - table [ref=f1e190]:
                  - rowgroup [ref=f1e191]:
                    - row [ref=f1e192]:
                      - cell [ref=f1e193]
                      - cell "General Ledger Post (12/17/2026 17:14:07)" [ref=f1e194]
              - link "Print Pick Slips (12/17/2026 16:56:23)" [ref=f1e195] [cursor=pointer]:
                - table [ref=f1e196]:
                  - rowgroup [ref=f1e197]:
                    - row [ref=f1e198]:
                      - cell [ref=f1e199]
                      - cell "Print Pick Slips (12/17/2026 16:56:23)" [ref=f1e200]
            - generic [ref=f1e201] [cursor=pointer]
        - generic [ref=f1e202]:
          - generic [ref=f1e203] [cursor=pointer]:
            - button "Favorites Hide" [ref=f1e205]
            - heading "Favorites" [level=3] [ref=f1e206]
          - generic [ref=f1e208]:
            - link "Manage Favorites" [ref=f1e209] [cursor=pointer]:
              - table [ref=f1e210]:
                - rowgroup [ref=f1e211]:
                  - row [ref=f1e212]:
                    - cell [ref=f1e213]
                    - cell "Manage Favorites" [ref=f1e214]
            - link "New Folder 1Folder" [ref=f1e215] [cursor=pointer]:
              - table [ref=f1e216]:
                - rowgroup [ref=f1e217]:
                  - row [ref=f1e218]:
                    - cell [ref=f1e219]
                    - cell "New Folder 1" [ref=f1e220]
            - link "New Folder 2Folder" [ref=f1e221] [cursor=pointer]:
              - table [ref=f1e222]:
                - rowgroup [ref=f1e223]:
                  - row [ref=f1e224]:
                    - cell [ref=f1e225]
                    - cell "New Folder 2" [ref=f1e226]
            - link "New Folder 3Folder" [ref=f1e227] [cursor=pointer]:
              - table [ref=f1e228]:
                - rowgroup [ref=f1e229]:
                  - row [ref=f1e230]:
                    - cell [ref=f1e231]
                    - cell "New Folder 3" [ref=f1e232]
            - link "Address Book Revisions" [ref=f1e233] [cursor=pointer]:
              - table [ref=f1e234]:
                - rowgroup [ref=f1e235]:
                  - row [ref=f1e236]:
                    - cell [ref=f1e237]
                    - cell "Address Book Revisions" [ref=f1e238]
  - status
  - generic [ref=f1e240]:
    - button "OGL Widget. To move around, please hold and drag" [ref=f1e241]
    - iframe [ref=f1e242]:
      - /baseURI: https://guidedlearning.oracle.com/
      - generic:
        - link "Help Center" [ref=f16e1] [cursor=pointer]:
          - /url: javascript:void(0);
        - button "Move" [ref=f16e4] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '../fixtures/jde';
  2  | 
  3  | /** Items and inventory – P4101 and P41202 (TC023–TC029). Read-only on the shared demo. */
  4  | const MASTER = 'P4101', MASTER_FORM = 'Work With Item Master Browse';
  5  | const AVAIL = 'P41202', AVAIL_FORM = 'Work With Item Availability';
  6  | 
  7  | /** True when an EnterpriseOne error label is visible in the shell or in any frame. */
  8  | async function errorShown(page: import('@playwright/test').Page, text: string) {
  9  |   const visible = await Promise.all(page.frames().map(frame =>
  10 |     frame.getByText(text, { exact: true }).first().isVisible().catch(() => false)));
  11 |   return visible.some(Boolean);
  12 | }
  13 | 
  14 | test('TC023 – Display the item master', async ({ view }) => {
  15 |   await view.open(MASTER, MASTER_FORM);
  16 |   await view.search();
  17 |   const first = view.rows.first();
  18 |   await expect(await view.cell(first, 'Item Number')).toHaveText(/\S/);
  19 |   await expect(await view.cell(first, 'Description')).toHaveText(/\S/);
  20 | });
  21 | 
  22 | test('TC024 – Find an item by number', async ({ view }) => {
  23 |   await view.open(MASTER, MASTER_FORM);
  24 |   await view.search();
  25 |   const item = (await (await view.cell(view.rows.first(), 'Item Number')).innerText()).trim();
  26 |   await view.filter('Item Number', item);
  27 |   await expect(await view.cell(view.rows.first(), 'Item Number')).toHaveText(item);
  28 |   expect(new Set(await view.column('Item Number'))).toEqual(new Set([item]));
  29 | });
  30 | 
  31 | test('TC025 – Search for an unknown item number', async ({ view }) => {
  32 |   await view.open(MASTER, MASTER_FORM);
  33 |   await view.search();
  34 |   await view.filter('Item Number', 'QA_AUTO_' + Date.now());
  35 |   await view.expectNoRecords();
  36 | });
  37 | 
  38 | test('TC026 – Check item availability by location', async ({ view }) => {
  39 |   // Take an existing item number from the item master...
  40 |   await view.open(MASTER, MASTER_FORM);
  41 |   await view.search();
  42 |   const key = (await view.rows.first().locator('td').nth(2).innerText()).trim();
  43 |   expect(key.length).toBeGreaterThan(0);
  44 |   // ...then look up its availability.
  45 |   await view.open(AVAIL, AVAIL_FORM);
  46 |   const item = view.frame.locator('#C0_17');
  47 |   await item.fill(key);
  48 |   await view.search();
  49 |   await expect(item).toHaveValue(key);
  50 |   // Location columns hold text; quantity columns hold numbers.
  51 |   for (const label of ['Location', 'Branch/ Plant', 'On Hand', 'Available']) {
  52 |     await expect(await view.cell(view.rows.first(), label), label)
  53 |       .toHaveText(['On Hand', 'Available'].includes(label) ? /^[\d,.() +\-]+$/ : /\S/);
  54 |   }
  55 | });
  56 | 
  57 | test('TC027 – Reject an availability search without item number', async ({ view }) => {
  58 |   await view.open(AVAIL, AVAIL_FORM);
  59 |   // Item Number is mandatory: clear it and run Find.
  60 |   const item = view.frame.locator('#C0_17');
  61 |   await item.clear();
  62 |   await view.find.click();
  63 |   // The form reports one error and puts the cursor back on the faulty field.
  64 |   await expect(view.frame.locator('body')).toContainText(/1 Errors?/i);
  65 |   await expect(item).toBeFocused();
  66 |   // EnterpriseOne can render the floating error in the shell or the application frame.
  67 |   await expect.poll(() => errorShown(view.e1.page, 'Blanks Invalid'), { message: 'Blanks Invalid visible for Item Number' }).toBe(true);
  68 |   await expect(view.rows).toHaveCount(0);
  69 |   test.info().annotations.push({ type: 'observed', description: 'Blanks Invalid • Item Number • 0 rows' });
  70 | });
  71 | 
  72 | test('TC028 – Reject an unknown item in availability', async ({ view }) => {
  73 |   await view.open(AVAIL, AVAIL_FORM);
  74 |   await view.frame.locator('#C0_17').fill('QA_AUTO_999');
  75 |   await view.find.click();
  76 |   await expect(view.frame.locator('body')).toContainText(/1 Errors?/i);
  77 |   await expect.poll(() => errorShown(view.e1.page, 'Item Number Invalid'), { message: 'Item Number Invalid visible' }).toBe(true);
  78 |   await expect(view.rows).toHaveCount(0);
  79 |   test.info().annotations.push({ type: 'observed', description: 'Item Number Invalid • QA_AUTO_999 • 0 rows' });
  80 | });
  81 | 
  82 | test('TC029 – Filter items by stocking type', async ({ view }) => {
  83 |   await view.open(MASTER, MASTER_FORM);
  84 |   await view.search();
  85 |   // S = stock item, the most common stocking type on the demo.
  86 |   await view.filter('Stocking Type', 'S');
  87 |   await expect(view.rows.first()).toBeVisible({ timeout: 35000 });
> 88 |   expect(new Set(await view.column('Stocking Type'))).toEqual(new Set(['S']));
     |                                                       ^ Error: expect(received).toEqual(expected) // deep equality
  89 | });
  90 | 
```