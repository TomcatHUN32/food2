import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, Users, Edit2, Check, X } from 'lucide-react';
import { settingsApi } from '@/services/api';

export interface TableItem {
  id: string;
  name: string;
  capacity: number;
}

interface Props {
  activeDineInOrders: any[];
  onOpenTable: (table: TableItem, orderId?: string) => void;
}

export default function TablesPanel({ activeDineInOrders, onOpenTable }: Props) {
  const [tables, setTables] = useState<TableItem[]>([]);
  const [editingTable, setEditingTable] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ name: '', capacity: 2 });

  useEffect(() => {
    loadTables();
  }, []);

  const loadTables = async () => {
    try {
      const res = await settingsApi.get('tables');
      if (res.data?.value && Array.isArray(res.data.value)) {
        setTables(res.data.value);
      } else {
        const defaultTables = [
          { id: '1', name: 'Asztal 1', capacity: 2 },
          { id: '2', name: 'Asztal 2', capacity: 2 },
          { id: '3', name: 'Asztal 3', capacity: 4 },
          { id: '4', name: 'Asztal 4', capacity: 4 },
        ];
        setTables(defaultTables);
        await settingsApi.update('tables', defaultTables);
      }
    } catch {
      // ignore
    }
  };

  const addTable = async () => {
    const newId = Date.now().toString();
    const newTable = { id: newId, name: `Új asztal`, capacity: 2 };
    const newTables = [...tables, newTable];
    setTables(newTables);
    await settingsApi.update('tables', newTables);
  };

  const removeTable = async (id: string) => {
    if (!window.confirm('Biztosan törlöd ezt az asztalt?')) return;
    const newTables = tables.filter(t => t.id !== id);
    setTables(newTables);
    await settingsApi.update('tables', newTables);
  };

  const saveEdit = async () => {
    const newTables = tables.map(t => 
      t.id === editingTable ? { ...t, name: editForm.name, capacity: editForm.capacity } : t
    );
    setTables(newTables);
    setEditingTable(null);
    await settingsApi.update('tables', newTables);
  };

  return (
    <div className="h-full bg-[#eef1f4] p-6 overflow-y-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-foreground">Asztalok</h2>
        <Button onClick={addTable} className="bg-[#e73423] hover:bg-[#b91c1c] text-white">
          + Új asztal
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {tables.map(table => {
          const activeOrder = activeDineInOrders.find(o => o.address === table.name);
          const isOccupied = !!activeOrder;
          const isEditing = editingTable === table.id;

          return (
            <Card key={table.id} className="bg-white border-0 shadow-sm rounded-xl overflow-hidden flex flex-col h-full relative">
              <CardContent className="p-4 flex-1 flex flex-col">
                {isEditing ? (
                  <div className="space-y-3 mb-4">
                    <div>
                      <span className="text-xs text-muted-foreground block mb-1">Asztal neve</span>
                      <Input 
                        value={editForm.name} 
                        onChange={e => setEditForm({...editForm, name: e.target.value})} 
                        className="h-8"
                      />
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground block mb-1">Kapacitás (fő)</span>
                      <Input 
                        type="number" 
                        value={editForm.capacity} 
                        onChange={e => setEditForm({...editForm, capacity: Number(e.target.value)})} 
                        className="h-8"
                      />
                    </div>
                    <div className="flex gap-2 justify-end mt-2">
                      <Button size="sm" variant="outline" onClick={() => setEditingTable(null)} className="h-8 w-8 p-0">
                        <X className="w-4 h-4 text-red-500" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={saveEdit} className="h-8 w-8 p-0 border-green-200 bg-green-50 hover:bg-green-100">
                        <Check className="w-4 h-4 text-green-600" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-base text-foreground">{table.name}</h3>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditingTable(table.id); setEditForm({ name: table.name, capacity: table.capacity }); }} className="text-muted-foreground hover:text-primary transition-colors">
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => removeTable(table.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center text-xs text-muted-foreground mb-3">
                      <Users className="w-3 h-3 mr-1" />
                      {table.capacity} fő
                    </div>

                    <div className="mb-4">
                      {isOccupied ? (
                        <div>
                          <span className="text-[#e73423] font-semibold text-sm">Foglalt</span>
                          <span className="text-xs text-muted-foreground block truncate mt-1">
                            {activeOrder.items.map((i: any) => `${i.quantity}x ${i.name}`).join(', ')}
                          </span>
                          <span className="text-sm font-bold block mt-1">{activeOrder.total.toLocaleString('hu-HU')} Ft</span>
                        </div>
                      ) : (
                        <span className="text-[#059669] font-semibold text-sm">Szabad</span>
                      )}
                    </div>

                    <div className="mt-auto pt-2">
                      <Button 
                        variant="outline" 
                        className={`w-full h-10 border-border text-sm font-medium ${isOccupied ? 'bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100' : 'text-primary hover:bg-secondary'}`}
                        onClick={() => onOpenTable(table, activeOrder?._id)}
                      >
                        {isOccupied ? 'Rendelés szerkesztése' : 'Új rendelés'}
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
