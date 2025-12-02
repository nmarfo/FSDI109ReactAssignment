

function Admin() {
    return(
        <div>
            <h1 className="text-center mb-5">Store Admininstration</h1>

            <div className="d-flex gap-4">
                <section className="w-50 bg-primary">1</section>

                <section className="w-50 ">
                    <div className="p-4 border rounderd by-white">
                        <div className="mb-3">
                            <label className="form-label">Code</label>
                            <input type="text"  className="form-control"/>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Discount</label>
                            <input type="number"  className="form-control"/>
                        </div>

                        <div className="text-center">
                            <button className="btn btn-dark">Save Coupon</button>
                        </div>
                    
                    </div>
                </section>

            </div>
        </div>
    )

    
}
export default Admin;